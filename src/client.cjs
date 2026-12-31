// DSH browser factory source. Uses the host's shared React and native Modal; no bundled UI runtime.
const { createElement, useSyncExternalStore } = require('react');
const { Button, Modal } = require('@deepseek-ai/dsh-client-ui-primitives/client');

// PLUGIN_PACKAGE_NAME is injected from package.json by scripts/build.mjs.
exports.name = `${PLUGIN_PACKAGE_NAME}-status`;
exports.inject = ['slots'];

// Localize only our fixed diagnostic copy, never a provider's raw error text.
function localize(text, chinese) {
  const states = {
    bundled: '包内目录', current: '目录已更新', retired: '已确认型号缺失',
    'pending-removal': '等待下线确认', 'offline-or-invalid': '离线或目录异常',
    cancelled: '刷新已取消', 'paused-user-config': '已暂停：使用自定义配置',
    'invalid-command': '命令格式有误',
  };
  return text.split('\n').map((original) => {
    let line = original
      .replace('Models / 型号', chinese ? '型号' : 'Models')
      .replace('Updated / 有效时间', chinese ? '有效时间' : 'Updated')
      .replace('Refresh / 刷新', chinese ? '刷新' : 'Refresh')
      .replace('Last local failure / 本会话最近故障', chinese ? '本会话最近故障' : 'Last local failure');
    if (chinese) {
      line = line.replace('startup + 30 min', '启动及每30分钟')
        .replace('pending / 等待中', '等待中');
      for (const [state, label] of Object.entries(states)) {
        if (line === `AskDodo Models: ${state}`) return `AskDodo Models：${label}`;
      }
    } else line = line.replace('pending / 等待中', 'pending');
    if (line.startsWith('/askdodo help ·')) return chinese
      ? '/askdodo help 查看故障说明；/askdodo refresh 刷新目录'
      : '/askdodo help for recovery; /askdodo refresh for the catalog';
    const separator = line.indexOf(' / ');
    return separator === -1 ? line : chinese ? line.slice(separator + 3) : line.slice(0, separator);
  }).join('\n');
}

function interruptedText(binding) {
  if (!binding) return { unavailable: true };
  // Borrow only this already-open Session's public event window. Never open, page or search history.
  const entries = binding.eventSource.getSnapshot().entries;
  let provider;
  let candidate;
  let previousSeq;
  for (const entry of entries) {
    if (entry.type !== 'event') continue;
    const event = entry.event;
    if (!Number.isSafeInteger(event.seq) || event.seq < 0) { provider = undefined; candidate = undefined; previousSeq = undefined; continue; }
    if (previousSeq !== undefined && event.seq !== previousSeq + 1) { provider = undefined; candidate = undefined; }
    previousSeq = event.seq;
    if (event.type === 'request/header') provider = event.data.header?.config?.provider;
    if (event.type !== 'assistant/attempt' || provider !== 'askdodo-models' || !Array.isArray(event.data.stream)) continue;
    const failed = event.data.stream.some((record) => record.type === 'chunk' && record.chunk?.type === 'finish'
      && ['error', 'aborted'].includes(record.chunk.reason?.kind));
    if (failed) candidate = event;
  }
  if (!candidate) return { unavailable: true };
  const limit = 64 * 1024;
  let text = '';
  let truncated = false;
  const append = (fragment) => {
    if (typeof fragment !== 'string' || !fragment) return;
    const remaining = limit - text.length;
    if (fragment.length > remaining) truncated = true;
    if (remaining > 0) text += fragment.slice(0, remaining);
  };
  // Ordinary text only. Do not read reasoning, tool arguments/results, block payloads or failure text.
  for (const record of candidate.data.stream) {
    if (record.type === 'text-chunks' && Array.isArray(record.texts)) {
      for (const fragment of record.texts) append(fragment);
    } else if (record.type === 'chunk' && record.chunk?.type === 'text-delta') append(record.chunk.text);
  }
  return text ? { text, turn: candidate.data.turn, step: candidate.data.step, time: candidate.time, truncated }
    : { unavailable: true };
}

exports.apply = (ctx) => {
  let result = null;
  const listeners = new Set();
  const subscribe = (listener) => { listeners.add(listener); return () => listeners.delete(listener); };
  const snapshot = () => result;
  const update = (next) => { result = next; for (const listener of listeners) listener(); };
  const dismiss = () => update(null);
  const locale = ctx.get('locale');
  const language = () => locale?.getSnapshot().active ?? 'en';
  const observeLanguage = (listener) => locale?.subscribe(listener) ?? (() => {});
  const matchesCurrent = (entry) => {
    const currentSession = ctx.get('uiSession')?.adapter.current.getSnapshot();
    return currentSession?.key === entry.sessionId && ctx.get('sessions')?.binding(entry.sessionId) === entry.binding;
  };
  const viewInterrupted = () => {
    if (!result) return;
    if (!matchesCurrent(result)) { dismiss(); return; }
    let partial;
    try {
      const binding = ctx.get('sessions')?.binding(result.sessionId);
      partial = binding?.sessionId === result.sessionId ? interruptedText(binding) : { unavailable: true };
    } catch { partial = { unavailable: true }; }
    update({ ...result, partial });
  };

  function StatusDialog() {
    const current = useSyncExternalStore(subscribe, snapshot);
    const chinese = String(useSyncExternalStore(observeLanguage, language)).startsWith('zh');
    if (current === null) return null;
    const close = chinese ? '关闭' : 'Close';
    const partial = current.partial;
    const partialView = partial ? createElement('section', { style: { marginTop: 16 } },
      createElement('strong', null, chinese ? '本会话最近失败请求的已接收正文' : 'Received text from this conversation’s latest failed request'),
      partial.unavailable ? createElement('p', null, chinese
        ? '当前已加载窗口没有可核验的 AskDodo 失败请求正文。未查询其他会话或更早历史。'
        : 'No verifiable AskDodo failed-request text is in the loaded window. No other session or older history was queried.')
        : createElement('div', null,
          createElement('p', null, `${chinese ? '轮次' : 'Turn'} ${partial.turn} · ${chinese ? '步骤' : 'Step'} ${partial.step} · ${new Date(partial.time).toLocaleString()}`),
          createElement('p', null, chinese ? '未完成内容，仅供核对；不会发送给模型或保存副本。' : 'Incomplete text for review only; no model submission or saved copy.'),
          createElement('div', { style: { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', userSelect: 'text' } }, partial.text),
          partial.truncated ? createElement('p', null, chinese ? '仅显示前 65,536 个字符。' : 'Only the first 65,536 characters are shown.') : null)) : null;
    return createElement(Modal, {
      open: true,
      title: chinese ? 'AskDodo Models · 状态' : 'AskDodo Models · Status',
      onClose: dismiss,
      closeLabel: close,
      footer: createElement('div', { style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
        createElement(Button, { onClick: viewInterrupted }, chinese ? '查看中断正文' : 'View interrupted text'),
        createElement(Button, { variant: 'primary', onClick: dismiss, 'data-modal-autofocus': true }, close)),
    }, createElement('div', {
      style: { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', maxHeight: '60vh', overflowY: 'auto', lineHeight: 1.6 },
      role: 'status',
    }, localize(current.text, chinese), partialView));
  }

  // A root overlay remains visible even while DSH keeps an otherwise empty session on its hero page.
  ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay', id: `${PLUGIN_PACKAGE_NAME}.command-result`,
  }, StatusDialog));
  ctx.inject(['commandUi'], (scope) => {
    scope.on('command/executed', (sessionId, commandName, outcome) => {
      // Avoid claiming an unrelated plugin's same-named command after a registration collision.
      if (commandName !== 'askdodo' || typeof outcome.text !== 'string' || outcome.text.length > 32_768
        || !/^AskDodo Models: (?:bundled|current|retired|pending-removal|offline-or-invalid|cancelled|paused-user-config|invalid-command)\n/.test(outcome.text)) return;
      const entry = { text: outcome.text, sessionId, binding: ctx.get('sessions')?.binding(sessionId) };
      // A long-running refresh may settle after navigation; never reopen its old conversation.
      if (matchesCurrent(entry)) update(entry);
    });
  });
  ctx.inject(['uiSession'], (scope) => {
    scope.effect(() => scope.uiSession.adapter.current.subscribe(() => {
      if (result && !matchesCurrent(result)) dismiss();
    }));
  });
  ctx.on('dispose', () => { result = null; listeners.clear(); });
};
