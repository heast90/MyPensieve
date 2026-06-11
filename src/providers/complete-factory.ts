/**
 * Provider-aware CompleteFn factory for the memory extractor.
 *
 * The extractor needs a uniform one-shot completion interface. Different
 * providers have different wire formats (Anthropic messages, OpenAI chat,
 * Ollama's native chat endpoint). This factory returns a CompleteFn that
 * dispatches to the correct shim and handles API key lookup.
 */
import type { CompleteFn } from "../memory/extractor.js";
import { anthropicComplete } from "./anthropic-complete.js";
import { ollamaComplete } from "./ollama-complete.js";
import { openaiComplete } from "./openai-complete.js";
import { openrouterComplete } from "./openrouter-complete.js";
import { readProviderApiKey } from "./secrets.js";

// ★═══ [扩展] 导入自定义 CompleteFn 系统 ═══★
import {
	registerCustomCompleteFn as _registerCustomComplete,
	buildCompleteFnWithFallback,
} from "./custom-provider-system.js";

export class UnsupportedExtractorProviderError extends Error {
	constructor(public readonly provider: string) {
		super(
			`Provider '${provider}' is not wired into the extractor. Supported: ollama, anthropic, openai, openrouter.`,
		);
		this.name = "UnsupportedExtractorProviderError";
	}
}

/**
 * Return a CompleteFn bound to the given provider. API keys for non-ollama
 * providers are resolved ONCE here (fail-fast if missing) and captured in the
 * returned closure, so a missing key surfaces a single error rather than N
 * per-session failures during an extraction run.
 *
 * ★═══ [扩展] 现在也支持通过 registerCustomCompleteFn 注册的自定义 provider ═══★
 */
export function buildCompleteFn(provider: string): CompleteFn {
	// 内置 provider 的构建逻辑（作为回调传给扩展系统）
	const builtinBuild = (p: string): CompleteFn | null => {
		switch (p) {
			case "ollama":
				return (a) =>
					ollamaComplete({ model: a.model, system: a.system, prompt: a.prompt, json: true });
			case "anthropic":
				return (a) =>
					anthropicComplete({
						apiKey: readProviderApiKey("anthropic"),
						model: a.model,
						system: a.system,
						prompt: a.prompt,
						json: true,
					});
			case "openai":
				return (a) =>
					openaiComplete({
						apiKey: readProviderApiKey("openai"),
						model: a.model,
						system: a.system,
						prompt: a.prompt,
						json: true,
					});
			case "openrouter":
				return (a) =>
					openrouterComplete({
						apiKey: readProviderApiKey("openrouter"),
						model: a.model,
						system: a.system,
						prompt: a.prompt,
						json: true,
					});
			default:
				return null;
		}
	};

	// ★═══ [扩展] 先查内置，再查自定义 ═══★
	const fn = buildCompleteFnWithFallback(provider, builtinBuild, readProviderApiKey);
	if (fn) return fn;

	throw new UnsupportedExtractorProviderError(provider);
}

// ★═══ [扩展] 导出自定义 CompleteFn 注册函数 ═══★
export const registerCustomCompleteFn = _registerCustomComplete;
