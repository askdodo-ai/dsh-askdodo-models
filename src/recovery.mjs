const GROUPS = {
  MISSING_CREDENTIAL: 'key', INVALID_CREDENTIAL: 'key', AUTH: 'auth', HTTP_401: 'key', HTTP_403: 'access',
  QUOTA: 'quota', ACCOUNT_QUOTA: 'quota', HTTP_402: 'quota',
  RATE_LIMIT: 'rate-or-busy', HTTP_429: 'rate', HTTP_503: 'busy', upstream_busy: 'busy',
  STREAM_CLOSED: 'interrupted', TRANSPORT: 'interrupted', TIMEOUT: 'interrupted', ABORTED: 'interrupted',
  UNKNOWN_MODEL: 'model', MODEL_UNSUPPORTED: 'model',
  CONTEXT_WINDOW_EXCEEDED: 'input', UNSUPPORTED_CONTENT: 'input', IMAGE_OFFLOAD_REQUIRED: 'input',
};

// Store only a finite category. Never inspect/retain error messages, response bodies or arbitrary text.
export function failureCategory(error) {
  const codes = [];
  const seen = new Set();
  const queue = [error];
  const own = (object, key) => Object.getOwnPropertyDescriptor(object, key)?.value;
  while (queue.length && seen.size < 10) {
    const current = queue.shift();
    if (!current || typeof current !== 'object' || seen.has(current)) continue;
    seen.add(current);
    const code = own(current, 'code');
    if (typeof code === 'string') codes.push(code);
    const status = own(current, 'status');
    if ([401, 402, 403, 429, 503].includes(status)) codes.push(`HTTP_${status}`);
    queue.push(own(current, 'cause'), own(current, 'failure'));
  }
  if (codes.includes('api_key_spend_limit_exceeded')) return 'key-limit';
  if (codes.includes('daily_limit_exceeded')) return 'key-limit';
  if (codes.includes('insufficient_credits')) return 'balance';
  // pi-ai can classify a 503 as RATE_LIMIT; its preserved HTTP status is more specific.
  // Without that fact, a generic RATE_LIMIT does not establish who was throttled.
  for (const status of ['HTTP_401', 'HTTP_403', 'HTTP_402', 'HTTP_503', 'HTTP_429']) {
    if (codes.includes(status)) return GROUPS[status];
  }
  if (codes.includes('upstream_busy')) return 'busy';
  for (const code of codes) if (Object.hasOwn(GROUPS, code)) return GROUPS[code];
  return 'unknown';
}

export const RECOVERY = Object.freeze({
  auth: 'Authentication/access failed: check the AskDodo key and account/model permissions in Settings → Models → AskDodo. / 认证或访问失败：在 AskDodo 模型设置核对 Key，并检查账户和型号权限。',
  key: 'Key missing/rejected: Account menu → Settings → Models → AskDodo → Edit → API key → Apply. Check the key belongs to AskDodo. / 密钥缺失或被拒绝：在 AskDodo 模型设置中更换 Key 并 Apply，勿填到 DeepSeek 官方表单。',
  access: 'Access denied: check AskDodo key/model access; DSH tool permission is separate. / 访问被拒绝：检查 AskDodo Key 和型号权限，DSH 工具权限需另行核对。',
  quota: 'Quota/billing: check both account Credits at https://askdodo.com/askdodo-api/usage/ and key limits at https://askdodo.com/askdodo-api/keys/. The available error code does not distinguish them. Resume manually. / 额度或余额：分别检查账户 Credits 和 Key 限额；现有错误码无法区分，请核对后手动继续。',
  'key-limit': 'Key limit reached: review this key at https://askdodo.com/askdodo-api/keys/ and resume manually after adjustment or reset. / Key 限额已达：核对该 Key 限额，调整或重置后手动继续。',
  balance: 'Credits insufficient: review https://askdodo.com/askdodo-api/usage/ and resume manually. / Credits 不足：核对用量和余额后手动继续。',
  rate: 'Request throttled (429): wait, inspect existing output and files, then continue manually only. Do not replay tools. / 请求受限（429）：先等待并检查已有输出和文件，之后仅手动继续，勿重放工具。',
  busy: 'Upstream temporarily busy or unavailable (503/busy): wait, inspect existing output and files, then continue manually only. Do not replay tools. / 上游暂时繁忙或不可用（503/busy）：先等待并检查已有输出和文件，之后仅手动继续，勿重放工具。',
  'rate-or-busy': 'Throttling or temporary upstream load: the host supplied only a generic code. Wait, inspect existing output and files, then continue manually only. Do not replay tools. / 请求受限或上游暂忙：宿主仅提供泛化错误码，无法区分。先等待并检查已有输出和文件，之后仅手动继续，勿重放工具。',
  interrupted: 'Interrupted: inspect partial output, project changes and usage before continuing. A stopped request may be charged. Do not replay writes or tools blindly. / 请求中断：先检查部分输出、项目差异和用量；停止仍可能收费，勿直接重放写入或工具。',
  model: 'Model unavailable: keep the draft, check /askdodo status, then choose another exact model with the native picker or /model. No automatic replacement. / 型号不可用：保留草稿，查看 /askdodo status，再用原生选择器或 /model 手选其他型号，不自动替换。',
  input: 'Unsupported input: check image support and context size; remove attachments, shorten input or select a suitable model explicitly. / 输入不兼容：核对视觉和上下文容量，移除附件、缩短输入或手选合适型号。',
  unknown: 'Unclassified failure: inspect the native error locally; do not share keys or raw request/response data. Check partial output and files before continuing. / 未分类故障：在本地查看原生错误，勿外发 Key 或原始请求/响应，继续前检查输出和文件。',
});
