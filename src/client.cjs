// DSH browser factory source. Uses the host's shared React and native Modal; no bundled UI runtime.
const { createElement, useSyncExternalStore } = require('react');
const { Button, Modal } = require('@deepseek-ai/dsh-client-ui-primitives/client');

exports.name = 'askdodo-models-status';
exports.inject = ['slots'];

// Localize only our fixed diagnostic copy, never a provider's raw error text.
function localize(text, chinese) {
  const states = {
    bundled: '包内目录', current: '目录已更新', retired: '已确认型号缺失',
    'pending-removal': '等待下线确认', 'offline-or-invalid': '离线或目录异常',
    cancelled: '刷新已取消', 'paused-user-config': '已暂停：使用自定义配置',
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

  function StatusDialog() {
    const current = useSyncExternalStore(subscribe, snapshot);
    const chinese = String(useSyncExternalStore(observeLanguage, language)).startsWith('zh');
    if (current === null) return null;
    const close = chinese ? '关闭' : 'Close';
    return createElement(Modal, {
      open: true,
      title: chinese ? 'AskDodo Models · 状态' : 'AskDodo Models · Status',
      onClose: dismiss,
      closeLabel: close,
      footer: createElement(Button, { variant: 'primary', onClick: dismiss, 'data-modal-autofocus': true }, close),
    }, createElement('div', {
      style: { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', maxHeight: '60vh', overflowY: 'auto', lineHeight: 1.6 },
      role: 'status',
    }, localize(current.text, chinese)));
  }

  // A root overlay remains visible even while DSH keeps an otherwise empty session on its hero page.
  ctx.slots.inject('shell.overlay', () => ctx.slots.register({
    name: 'shell.overlay', id: 'dsh-askdodo.command-result',
  }, StatusDialog));
  ctx.inject(['commandUi'], (scope) => {
    scope.on('command/executed', (_sessionId, commandName, outcome) => {
      if (commandName !== 'askdodo' || typeof outcome.text !== 'string' || !outcome.text) return;
      update({ text: outcome.text });
    });
  });
  ctx.on('dispose', () => { result = null; listeners.clear(); });
};
