/**
 * DeepSeek Custom Provider Plugin for MyPensieve
 *
 * 安装方法:
 *   1. 创建目录: mkdir -p ~/.mypensieve/providers
 *   2. 将此文件复制到: cp deepseek.js ~/.mypensieve/providers/
 *   3. 创建 API 密钥文件:
 *      echo '{"api_key":"sk-your-deepseek-api-key"}' > ~/.mypensieve/.secrets/deepseek.json
 *      chmod 600 ~/.mypensieve/.secrets/deepseek.json
 *   4. 在 config.json 中使用 "deepseek/deepseek-chat" 作为模型
 *
 * API 密钥申请: https://platform.deepseek.com/api_keys
 */

/**
 * @param {import('../../src/providers/plugin-loader.js').CustomProviderAPI} api
 */
export function register(api) {
	// ============================================================
	// 1. 注册 Provider（核心 - 让 config 可以使用 "deepseek/xxx"）
	// ============================================================
	api.registerProvider("deepseek", ({ registry, modelIds, apiKey }) => {
		const models = modelIds.map((id) => ({
			id,
			name: `DeepSeek: ${id}`,
			api: "openai-completions",
			reasoning: id === "deepseek-reasoner",
			input: ["text"],
			cost: {
				input: id === "deepseek-chat" ? 0.27 : 0.14,
				output: id === "deepseek-chat" ? 1.1 : 0.28,
				cacheRead: id === "deepseek-chat" ? 0.07 : 0.014,
				cacheWrite: 0,
			},
			contextWindow: 64_000,
			maxTokens: 8_192,
			compat: {
				supportsStore: false,
				supportsDeveloperRole: true,
				maxTokensField: "max_tokens",
			},
		}));

		registry.registerProvider("deepseek", {
			baseUrl: "https://api.deepseek.com/v1",
			apiKey,
			api: "openai-completions",
			models,
		});
	});

	// ============================================================
	// 2. 注册 Extract CompleteFn（可选 - 用于记忆提取器）
	// ============================================================
	api.registerCompleteFn("deepseek", (apiKey) => async (args) => {
		const controller = new AbortController();
		const timeout = setTimeout(() => controller.abort(), 120_000);

		try {
			const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${apiKey}`,
				},
				body: JSON.stringify({
					model: args.model,
					messages: [
						{ role: "system", content: args.system },
						{ role: "user", content: args.prompt },
					],
					response_format: { type: "json_object" },
				}),
				signal: controller.signal,
			});

			if (!res.ok) {
				return { ok: false, text: "", error: `HTTP ${res.status} from DeepSeek` };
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
