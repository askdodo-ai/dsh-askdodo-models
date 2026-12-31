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
          registration.replace(candidate);
          current = { models: next.models, revision: next.revision };
          retired = next.retired;
          lastSuccess = new Date().toISOString();
          state = retired.length ? 'retired' : 'current';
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

  const status = () => [
    `AskDodo Models: ${automatic() ? state : 'paused-user-config'}`,
    `Catalog: ${current.models.length}/7; checked: ${lastChecked ?? 'not yet'}; accepted: ${lastSuccess ?? baseline.retrievedAt}`,
    'Public metadata only; no key/account/balance/inference probe. / 仅公开元数据，不验证 Key、余额或推理。',
    automatic() ? 'Refresh: at startup and every 30 minutes. Offline/invalid lists keep the last accepted or bundled list. / 启动及每30分钟刷新，异常保留最近有效或包内目录。'
      : 'Automatic updates paused for your model/endpoint/protocol overrides; your native settings are unchanged. / 检测到自定义型号、地址或协议，已暂停自动更新并保留原生配置。',
    pending ? 'Possible removal awaits a second complete changed-revision catalog after five minutes; current choices are retained. / 疑似下线等待至少五分钟后的第二份完整新版本目录确认，暂保留当前选项。' : '',
    retired.length ? `Confirmed absent: ${retired.join(', ')}. Keep drafts and select another model manually. / 已确认目录缺失，请保留草稿并手选其他型号。` : '',
  ].filter(Boolean).join('\n');

  ctx.on('agent/error', ({ agent, error }) => {
    if (agent.model.current()?.provider !== ROUTE) return;
    try { failures.set(agent, { category: failureCategory(error), at: new Date().toISOString() }); } catch { /* diagnostics must never disrupt the agent */ }
  });
  ctx.inject(['commands'], (child) => {
    try {
      child.commands.register({
        name: 'askdodo', description: 'AskDodo local status and recovery / 本地状态与故障指引',
        input: { hint: '[status | refresh | help]' }, recordInput: false,
        handler: async ({ agent, rawInput, signal }) => {
          const action = rawInput.trim();
          if (!['', 'status', 'refresh', 'help'].includes(action)) return { kind: 'error', text: 'Use /askdodo [status | refresh | help]. Do not enter an API key here. / 请勿在命令中填写 Key。' };
          if (action === 'refresh') await refresh(signal);
          const failure = failures.get(agent);
          const guidance = failure ? `Last local failure / 本会话最近故障: ${failure.category} (${failure.at})\n${RECOVERY[failure.category]}`
            : 'No AskDodo failure category recorded in this live session. / 本次运行尚未记录本会话 AskDodo 故障分类。';
          return { kind: 'success', text: `${status()}\n\n${guidance}\n\n${action === 'help' ? Object.values(RECOVERY).join('\n\n') : 'Use /askdodo help for all recovery guidance; /askdodo refresh only reads the public catalog. / help 查看恢复指引，refresh 仅刷新公开目录。'}` };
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
