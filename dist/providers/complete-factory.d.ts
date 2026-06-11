/**
 * Provider-aware CompleteFn factory for the memory extractor.
 *
 * The extractor needs a uniform one-shot completion interface. Different
 * providers have different wire formats (Anthropic messages, OpenAI chat,
 * Ollama's native chat endpoint). This factory returns a CompleteFn that
 * dispatches to the correct shim and handles API key lookup.
 */
import type { CompleteFn } from "../memory/extractor.js";
import { registerCustomCompleteFn as _registerCustomComplete } from "./custom-provider-system.js";
export declare class UnsupportedExtractorProviderError extends Error {
    readonly provider: string;
    constructor(provider: string);
}
/**
 * Return a CompleteFn bound to the given provider. API keys for non-ollama
 * providers are resolved ONCE here (fail-fast if missing) and captured in the
 * returned closure, so a missing key surfaces a single error rather than N
 * per-session failures during an extraction run.
 *
 * ★═══ [扩展] 现在也支持通过 registerCustomCompleteFn 注册的自定义 provider ═══★
 */
export declare function buildCompleteFn(provider: string): CompleteFn;
export declare const registerCustomCompleteFn: typeof _registerCustomComplete;
//# sourceMappingURL=complete-factory.d.ts.map