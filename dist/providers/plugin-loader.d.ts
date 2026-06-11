/**
 * Custom provider plugin loader.
 *
 * Scans ~/.mypensieve/providers/ for JavaScript/TypeScript plugin files and
 * loads them at startup. Each plugin file should export a `register` function
 * that receives an API object with methods to register custom providers.
 *
 * This allows users to add support for any LLM provider (DeepSeek, Google
 * Gemini, Mistral, Groq, etc.) without modifying MyPensieve's source code.
 *
 * @example
 * ```ts
 * // ~/.mypensieve/providers/deepseek.js
 * export function register(api) {
 *   // Register the provider so config can use "deepseek/model-name"
 *   api.registerProvider("deepseek", ({ registry, modelIds, apiKey }) => {
 *     const models = modelIds.map(id => ({
 *       id,
 *       name: `DeepSeek: ${id}`,
 *       api: "openai-completions",
 *       reasoning: false,
 *       input: ["text"],
 *       cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
 *       contextWindow: 128_000,
 *       maxTokens: 32_000,
 *     }));
 *     registry.registerProvider("deepseek", {
 *       baseUrl: "https://api.deepseek.com/v1",
 *       apiKey,
 *       api: "openai-completions",
 *       models,
 *     });
 *   });
 *
 *   // Register the extractor completion function (optional, for memory extraction)
 *   api.registerCompleteFn("deepseek", (apiKey) => async (args) => {
 *     const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
 *       method: "POST",
 *       headers: {
 *         "Content-Type": "application/json",
 *         Authorization: `Bearer ${apiKey}`,
 *       },
 *       body: JSON.stringify({
 *         model: args.model,
 *         messages: [
 *           { role: "system", content: args.system },
 *           { role: "user", content: args.prompt },
 *         ],
 *       }),
 *     });
 *     if (!res.ok) return { ok: false, text: "", error: `HTTP ${res.status}` };
 *     const json = await res.json();
 *     return { ok: true, text: json.choices?.[0]?.message?.content ?? "" };
 *   });
 * }
 * ```
 */
import { registerCustomProvider } from "./factory.js";
import { registerCustomCompleteFn } from "./complete-factory.js";
/**
 * API object passed to each plugin's `register` function.
 */
export interface CustomProviderAPI {
    /**
     * Register a custom provider so it can be used in config as "provider/modelId".
     * @param name - Provider name (e.g. "deepseek", "gemini", "mistral")
     * @param fn - Registration function
     */
    registerProvider: typeof registerCustomProvider;
    /**
     * Register a completion function for the memory extractor.
     * @param provider - Provider name (must match the one used in registerProvider)
     * @param factory - Factory that builds a CompleteFn from an API key
     */
    registerCompleteFn: typeof registerCustomCompleteFn;
}
/**
 * Load all custom provider plugins from ~/.mypensieve/providers/.
 *
 * Each .js or .mjs file in that directory is dynamically imported and its
 * `register` export is called with the CustomProviderAPI object.
 *
 * Call this once at application startup before any provider registration
 * occurs (e.g. in cli/index.ts main()).
 *
 * @returns Number of plugins successfully loaded
 */
export declare function loadCustomProviders(): Promise<number>;
//# sourceMappingURL=plugin-loader.d.ts.map