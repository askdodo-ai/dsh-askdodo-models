import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { Config } from '@deepseek-ai/dsh-llm-pi-ai/provider';
import { modelProfiles } from './catalog.mjs';
import { inspectCatalog, readPublicCatalog, REFRESH_INTERVAL_MS } from './refresh.mjs';
import { failureCategory, RECOVERY } from './recovery.mjs';

export { Config };
export const name = 'askdodo-models-provider';
export const inject = ['piAiProviders'];
const baseline = JSON.parse(readFileSync(new URL('../catalog.json', import.meta.url), 'utf8'));
const bundled = modelProfiles(baseline.models);
const ROUTE = 'askdodo-models';
const ENDPOINT = 'https://gateway.askdodo.com/api/v1';

// Identical official Config (no extra fields) keeps the native pi-ai Models editor and key handling.
function rowProfile(config) {
  return Object.fromEntries(Object.entries(config).filter(([key]) => key !== 'provider').flatMap(([key, value]) => {
    const current = value && typeof value.get === 'function' ? value.get() : value;
    return current === undefined ? [] : [[key, structuredClone(current)]];
  }));
}

function clean(value) {
  if (Array.isArray(value)) return value.map(clean);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).flatMap(([key, item]) => {
    const next = clean(item);
    return next === undefined || (next && typeof next === 'object' && !Array.isArray(next) && !Object.keys(next).length) ? [] : [[key, next]];
  }));
  return value;
}

export function apply(ctx, config) {
  let current = { models: baseline.models, revision: baseline.models[0].dodo.catalog_revision };
  let retired = [];
  let pending;
  let lastChecked;
  let lastSuccess;
  let state = 'bundled';
  let stopped = false;
  let controller;
  let task;
  const failures = new WeakMap();
  const stepSelections = new WeakMap();
  const profile = () => rowProfile(config);
  const automatic = (value = profile()) => config.provider === ROUTE && value.api === 'openai-completions'
    && value.baseURL === ENDPOINT && isDeepStrictEqual(clean(value.models), clean(bundled));
  const effective = () => {
    const value = profile();
    return automatic(value) ? { ...value, models: modelProfiles(current.models) } : value;
  };
  const registration = ctx.piAiProviders.register(config.provider, effective());
  ctx.on('loader/volatile-update', () => {
    controller?.abort();
    registration.replace(effective());
  });
  ctx.inject(['settings'], (child) => { child.effect(() => child.settings.configure({ auto: false }, ctx.fiber)); });

  const refresh = (signal) => {
    if (task) return task;
    if (!automatic()) return Promise.resolve('paused-user-config');
    controller = new AbortController();
    const requestSignal = signal ? AbortSignal.any([controller.signal, signal]) : controller.signal;
    task = (async () => {
      lastChecked = new Date().toISOString();
      try {
        const response = await readPublicCatalog(requestSignal);
        requestSignal.throwIfAborted();
        if (stopped || !automatic()) return 'paused-user-config';
        const next = inspectCatalog(response, baseline, current, pending, Date.now());
        if (next.models) {
          // Replace first: any adapter rejection leaves both our snapshot and the host unchanged.
          const candidate = { ...profile(), models: modelProfiles(next.models) };
          const changed = !isDeepStrictEqual(clean(modelProfiles(current.models)), clean(candidate.models));
          registration.replace(candidate);
          current = { models: next.models, revision: next.revision };
          retired = next.retired;
          lastSuccess = new Date().toISOString();
          state = retired.length ? 'retired' : 'current';
          // The pi-ai route registry updates the host profile; the native picker separately caches
          // listModels(). Publish its public invalidation only after committing a changed catalog.
          if (changed) {
            try { ctx.emit('llm/models-updated', config.provider); }
            catch { ctx.logger.warn('AskDodo model catalog accepted; a model-update listener failed.'); }
          }
        } else {
          state = 'pending-removal';
        }
        pending = next.pending;
      } catch {
        // Never log raw network errors or response bodies. Keep the previous accepted profile.
        state = requestSignal.aborted ? 'cancelled' : 'offline-or-invalid';
      } finally {
        task = undefined;
        controller = undefined;
      }
      return state;
    })();
    return task;
  };

  const status = () => {
    const auto = automatic();
    const count = auto ? current.models.length : profile().models?.length ?? 0;
    return [
    `AskDodo Models: ${auto ? state : 'paused-user-config'}`,
    auto ? `Models / 型号: ${count}/7 · Updated / 有效时间: ${lastSuccess ?? baseline.retrievedAt}` : `Models / 型号: ${count}`,
    'Anonymous metadata only / 仅匿名目录，不验证 Key 或余额。',
    auto ? (state === 'offline-or-invalid' ? 'Offline or invalid response; previous list retained. / 离线或目录异常，已保留有效列表。' : `Refresh / 刷新: startup + 30 min · ${lastChecked ?? 'pending / 等待中'}`)
      : 'Automatic updates paused for your model/endpoint/protocol overrides; your native settings are unchanged. / 检测到自定义型号、地址或协议，已暂停自动更新并保留原生配置。',
    auto && pending ? 'Possible removal awaits a second complete changed-revision catalog after five minutes; current choices are retained. / 疑似下线等待至少五分钟后的第二份完整新版本目录确认，暂保留当前选项。' : '',
    auto && retired.length ? `Confirmed absent: ${retired.join(', ')}. Keep drafts and select another model manually. / 已确认目录缺失：${retired.join(', ')}。请保留草稿并手选其他型号。` : '',
    ].filter(Boolean).join('\n');
  };

  // Attribute errors to the captured step selection, not a model the user may select mid-request.
  ctx.on('agent/pre-step', ({ agent, turn, step, modelSelection }, next) => {
    stepSelections.set(agent, { turn, step, provider: modelSelection.provider });
    return next();
  });
  ctx.on('agent/error', ({ agent, turn, step, error }) => {
    const selection = stepSelections.get(agent);
    if (selection?.turn !== turn || selection.step !== step || selection.provider !== ROUTE) return;
    try { failures.set(agent, { category: failureCategory(error), at: new Date().toISOString() }); } catch { /* diagnostics must never disrupt the agent */ }
  });
  ctx.inject(['commands'], (child) => {
    try {
      child.commands.register({
        name: 'askdodo', description: 'AskDodo local status and recovery / 本地状态与故障指引',
        input: { hint: '[status | refresh | help]' }, recordInput: false,
        handler: async ({ agent, rawInput, signal }) => {
          const action = rawInput.trim();
          if (!['', 'status', 'refresh', 'help'].includes(action)) return { kind: 'error', text: 'AskDodo Models: invalid-command\nUse /askdodo [status | refresh | help]. Do not enter an API key here. / 请使用 /askdodo [status | refresh | help]，勿在命令中填写 Key。' };
          if (action === 'refresh') await refresh(signal);
          const failure = failures.get(agent);
          const guidance = failure ? `Last local failure / 本会话最近故障: ${failure.category} (${failure.at})\n${RECOVERY[failure.category]}`
            : 'No recorded failure in this live session. / 本会话尚无故障记录。';
          return { kind: 'success', text: `${status()}\n\n${guidance}\n\n${action === 'help' ? Object.values(RECOVERY).join('\n\n') : '/askdodo help · 故障说明 | /askdodo refresh · 刷新目录'}` };
        },
      });
    } catch { ctx.logger.warn('AskDodo optional diagnostic command unavailable; see the bundled guide.'); }
  });

  const start = setTimeout(() => { void refresh(); }, 0);
  const timer = setInterval(() => { void refresh(); }, REFRESH_INTERVAL_MS);
  start.unref?.(); timer.unref?.();
  ctx.on('dispose', () => {
    stopped = true;
    clearTimeout(start); clearInterval(timer); controller?.abort();
  });
}
