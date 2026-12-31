// This allowlist is deliberate. Adding an ID requires a separate compatibility review.
export const MODEL_IDS = Object.freeze([
  'glm-5-3-flash-abliterated-u',
  'kimi-k3-1-pro-abliterated-u',
  'abliterated-large-v2-u',
  'glm-5-3-abliterated-u',
  'hy4-abliterated-u',
  'deepseek-v4-1-flash-1214-u',
  'deepseek-v4-pro-u',
]);

export const CATALOG_URL = 'https://gateway.askdodo.com/v1/api-models?type=text';
// Identity and capacity ceilings are reviewed locally. Remote display copy is never UI authority.
const MODEL_RULES = Object.freeze({
  'glm-5-3-flash-abliterated-u': ['GLM 5.3 Flash Abliterated', 1048576, 131072],
  'kimi-k3-1-pro-abliterated-u': ['Kimi K3.1 Pro Abliterated', 1048576, 131072],
  'abliterated-large-v2-u': ['Abliterated Large V2', 1000000, 32768],
  'glm-5-3-abliterated-u': ['GLM 5.3 Abliterated', 1048576, 131072],
  'hy4-abliterated-u': ['Hy4 Abliterated', 1048576, 65536],
  'deepseek-v4-1-flash-1214-u': ['DeepSeek V4.1 Flash 1214 Uncensored', 1048576, 65536],
  'deepseek-v4-pro-u': ['DeepSeek V4 Pro', 1048576, 393216],
});
export const catalogToken = (value) => typeof value === 'string' && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/.test(value);
const safeLabel = (value) => typeof value === 'string' && value.trim().length > 0 && value.length <= 160
  && !/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/.test(value);

function catalogPrice(price) {
  if (!price || price.unit !== 'microUSD/1M_tokens') return undefined;
  const amount = (value) => typeof value === 'string' && /^\d{1,20}$/.test(value);
  if (!amount(price.input) || !amount(price.output)) return undefined;
  const result = { unit: price.unit, input: price.input, output: price.output };
  for (const field of ['cache_read', 'cache_write']) {
    if (price[field] == null) result[field] = null;
    else if (amount(price[field])) result[field] = price[field];
    else return undefined;
  }
  if (catalogToken(price.price_version)) result.price_version = price.price_version;
  if (typeof price.effective_at === 'string' && /^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(price.effective_at)
    && price.effective_at.length <= 40 && Number.isFinite(Date.parse(price.effective_at))) result.effective_at = price.effective_at;
  return result;
}

export function selectModels(response, ids = MODEL_IDS) {
  if (!Array.isArray(response?.data)) throw new Error('Catalog must contain a data array');
  return ids.map((id) => {
    if (!Object.hasOwn(MODEL_RULES, id)) throw new Error('Model is outside the reviewed allowlist');
    const matches = response.data.filter((model) => model.id === id);
    if (matches.length !== 1) throw new Error(`Expected one catalog entry for ${id}; review missing or duplicate IDs`);
    const model = matches[0];
    const metadata = model.dodo;
    if (!safeLabel(model.name)) throw new Error(`Invalid catalog name: ${id}`);
    if (!Array.isArray(metadata?.protocols) || metadata.protocols.length > 8
      || metadata.protocols.some((protocol) => !catalogToken(protocol))
      || !metadata.protocols.includes('chat_completions') || metadata.tools !== true) {
      throw new Error(`Chat Completions and tool support required: ${id}`);
    }
    if (typeof metadata.vision !== 'boolean') throw new Error(`Missing vision declaration: ${id}`);
    for (const field of ['context_window', 'max_output_tokens']) {
      if (!Number.isSafeInteger(metadata[field]) || metadata[field] <= 0) throw new Error(`Invalid ${field}: ${id}`);
    }
    const [name, contextCeiling, outputCeiling] = MODEL_RULES[id];
    if (metadata.context_window > contextCeiling || metadata.max_output_tokens > outputCeiling
      || metadata.max_output_tokens > metadata.context_window) throw new Error(`Capacity change needs review: ${id}`);
    if (!catalogToken(metadata.catalog_revision)) throw new Error(`Invalid catalog revision: ${id}`);
    // These models have no declared thinking levels. Do not invent a provider-specific reasoning contract.
    if (!Array.isArray(metadata.thinking_levels) || metadata.thinking_levels.length || metadata.default_thinking_level != null) {
      throw new Error(`Thinking contract changed; review before updating: ${id}`);
    }
    if (metadata.uncensored_level != null && !['full', 'limited'].includes(metadata.uncensored_level)) {
      throw new Error(`Unknown content level; review before updating: ${id}`);
    }
    const dodo = {
      protocols: ['chat_completions'], context_window: metadata.context_window,
      max_output_tokens: metadata.max_output_tokens, tools: true, vision: metadata.vision,
      thinking_levels: [], default_thinking_level: null, catalog_revision: metadata.catalog_revision,
    };
    if (metadata.uncensored_level != null) dodo.uncensored_level = metadata.uncensored_level;
    for (const field of ['uncensored', 'zero_data_retention', 'tee', 'structured_output']) {
      if (typeof metadata[field] === 'boolean') dodo[field] = metadata[field];
    }
    const price = catalogPrice(metadata.price);
    if (price) dodo.price = price;
    return { id, object: 'model', name, dodo };
  });
}

export function modelProfiles(models) {
  return selectModels({ data: models }, models.map(({ id }) => id)).map(({ id, name, dodo }) => ({
    id,
    name: `${name} · ${{ full: 'Full', limited: 'Limited' }[dodo.uncensored_level] ?? 'Unspecified'}`,
    contextWindow: dodo.context_window,
    maxTokens: dodo.max_output_tokens,
    input: dodo.vision ? ['text', 'image'] : ['text'],
    reasoningEfforts: false,
  }));
}

export function renderPatch(catalog, packageName) {
  const models = selectModels({ data: catalog.models });
  const lines = [
    '# Generated by npm run build from catalog.json. Do not put API keys in this file.',
    '# Anonymous catalog metadata does not verify credentials or inference compatibility.',
    '- insert:',
    '    - id: askdodo-models-provider',
    `      name: ${JSON.stringify(packageName)}`,
    '      config:',
    '        provider: askdodo-models',
    '        displayName: AskDodo',
    '        apiKeyEnv: ASKDODO_MODELS_API_KEY',
    '        api: openai-completions',
    '        baseURL: https://gateway.askdodo.com/api/v1',
    '        compat:',
    '          supportsStore: false',
    '          supportsDeveloperRole: false',
    '          supportsReasoningEffort: false',
    '          supportsStrictMode: false',
    '          maxTokensField: max_tokens',
    '        models:',
  ];
  for (const model of models) {
    const data = model.dodo;
    const level = { full: 'Full', limited: 'Limited' }[data.uncensored_level] ?? 'Unspecified';
    lines.push(`          - id: ${JSON.stringify(model.id)}`,
      `            name: ${JSON.stringify(`${model.name} · ${level}`)}`,
      `            contextWindow: ${data.context_window}`,
      `            maxTokens: ${data.max_output_tokens}`,
      `            input: [text${data.vision ? ', image' : ''}]`,
      '            reasoningEfforts: false');
  }
  return `${lines.join('\n')}\n`;
}
