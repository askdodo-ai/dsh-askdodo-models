// DSH browser factory source. Uses the host's shared React and native Modal; no bundled UI runtime.
const { createElement, useSyncExternalStore } = require('react');
const { Button, Modal } = require('@deepseek-ai/dsh-client-ui-primitives/client');

exports.name = 'askdodo-models-status';
exports.inject = ['slots'];
exports.apply = (ctx) => {
  let result = null;
  const listeners = new Set();
  const subscribe = (listener) => { listeners.add(listener); return () => listeners.delete(listener); };
  const snapshot = () => result;
  const update = (next) => { result = next; for (const listener of listeners) listener(); };
  const dismiss = () => update(null);

  function StatusDialog() {
    const current = useSyncExternalStore(subscribe, snapshot);
    if (current === null) return null;
    return createElement(Modal, {
      open: true,
      title: 'AskDodo Models · Status / 状态',
      onClose: dismiss,
      closeLabel: 'Close / 关闭',
      footer: createElement(Button, { variant: 'primary', onClick: dismiss, 'data-modal-autofocus': true }, 'Close / 关闭'),
    }, createElement('div', {
      style: { whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', maxHeight: '60vh', overflowY: 'auto', lineHeight: 1.6 },
      role: 'status',
    }, current.text));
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
