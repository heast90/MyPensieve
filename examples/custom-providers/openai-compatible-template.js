/**
 * OpenAI 兼容 API 的自定义 Provider 模板
 *
 * 适用于: DeepSeek, Groq, Mistral, Together AI, Perplexity, Fireworks, 等
 * 这些服务都使用 OpenAI 兼容的 Chat Completions API 格式。
 *
 * 使用方法:
 *   1. 复制此文件为 ~/.mypensieve/providers/your-provider-name.js
 *   2. 修改下面的 PROVIDER_CONFIG 配置
 *   3. 创建 API 密钥文件:
 *      echo '{"api_key":"your-api-key"}' > ~/.mypensieve/.secrets/YOUR_PROVIDER.json
 *      chmod 600 ~/.mypensieve/.secrets/YOUR_PROVIDER.json
 *   4. 在 config.json 中使用 "YOUR_PROVIDER/model-name" 作为模型
 */

// ============================================================
// 修改这里 ↓ 适配你的 provider
// ============================================================
const PROVIDER_CONFIG = {
	/** Provider 名称（用于 config.json 中的 "provider/modelId"） */
	name: "my-provider",

	/** API 基础 URL */
	baseUrl: "https://api.example.com/v1",

	/** 显示名称 */
	displayName: "My Provider",

	/** 模型默认参数 */
	modelDefaults: {
		contextWindow: 128_000,
		maxTokens: 32_000,
		reasoning: false,
		input: ["text"],
		cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
	},

	/** 是否需要额外的 HTTP 头（如自定义 auth 方式） */
	extraHeaders: {},

	/** 自定义请求体转换（可选） */
	transformBody: null, // (model, messages, jsonMode) => body
};

// ============================================================
// 以下代码一般不需要修改
// ============================================================

/**
 * @param {import('../../src/providers/plugin-loader.js').CustomProviderAPI} api
 */
export function register(api) {
	const { name, baseUrl, displayName, modelDefaults } = PROVIDER_CONFIG;

	// 注册 Provider
	api.registerProvider(name, ({ registry, modelIds, apiKey }) => {
		const models = modelIds.map((id) => ({
			id,
			name: `${displayName}: ${id}`,
			api: "openai-completions",
			...modelDefaults,
		}));

		registry.registerProvider(name, {
			baseUrl,
			apiKey,
			api: "openai-completions",
			models,
		});
	});

	// 注册 Extract CompleteFn
	api.registerCompleteFn(name, (apiKey) => async (args) => {
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), 120_000);

		try {
			const messages = [
				{ role: "system", content: args.system },
				{ role: "user", content: args.prompt },
			];

			const body = PROVIDER_CONFIG.transformBody
				? PROVIDER_CONFIG.transformBody(args.model, messages, true)
				: {
						model: args.model,
						messages,
						response_format: { type: "json_object" },
					};

			const res = await fetch(`${baseUrl}/chat/completions`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${apiKey}`,
					...PROVIDER_CONFIG.extraHeaders,
				},
				body: JSON.stringify(body),
				signal: controller.signal,
			});

			if (!res.ok) {
				return { ok: false, text: "", error: `HTTP ${res.status} from ${name}` };
			}

			const json = await res.json();
			const text = json.choices?.[0]?.message?.content ?? "";
			return { ok: true, text };
		} catch (err) {
			const msg = err instanceof Error ? err.message : String(err);
			return { ok: false, text: "", error: msg };
		} finally {
			clearTimeout(timeout);
		}
	});
}
