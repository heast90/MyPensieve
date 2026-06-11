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
import fs from "node:fs";
import path from "node:path";
import { MYPENSIEVE_DIR } from "../config/paths.js";
import { captureError } from "../ops/index.js";
import { registerCustomProvider } from "./factory.js";
import { registerCustomCompleteFn } from "./complete-factory.js";
/** Directory where user places custom provider plugins */
const CUSTOM_PROVIDERS_DIR = path.join(MYPENSIEVE_DIR, "providers");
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
export async function loadCustomProviders() {
    const providersDir = CUSTOM_PROVIDERS_DIR;
    if (!fs.existsSync(providersDir)) {
        return 0; // No custom providers directory - nothing to load
    }
    let entries;
    try {
        entries = fs.readdirSync(providersDir, { withFileTypes: true });
    }
    catch (err) {
        const e = err instanceof Error ? err : new Error(String(err));
        captureError({
            severity: "low",
            errorType: "custom_providers_readdir",
            errorSrc: "providers:plugin-loader",
            message: `Failed to read custom providers directory: ${e.message}`,
            context: { providersDir },
        });
        return 0;
    }
    const pluginFiles = entries
        .filter((entry) => entry.isFile() &&
        !entry.name.startsWith(".") &&
        (entry.name.endsWith(".js") || entry.name.endsWith(".mjs")))
        .map((entry) => path.join(providersDir, entry.name));
    if (pluginFiles.length === 0) {
        return 0;
    }
    let loadedCount = 0;
    for (const filePath of pluginFiles) {
        try {
            const pluginUrl = pathToFileURL(filePath);
            const mod = await import(pluginUrl);
            if (typeof mod.register !== "function") {
                console.warn(`[mypensieve] WARNING: Custom provider plugin ${path.basename(filePath)} has no 'register' export. Skipping.`);
                continue;
            }
            const api = {
                registerProvider: registerCustomProvider,
                registerCompleteFn: registerCustomCompleteFn,
            };
            await mod.register(api);
            loadedCount++;
            console.log(`[mypensieve] Loaded custom provider plugin: ${path.basename(filePath)}`);
        }
        catch (err) {
            const e = err instanceof Error ? err : new Error(String(err));
            captureError({
                severity: "medium",
                errorType: "custom_provider_plugin_error",
                errorSrc: "providers:plugin-loader",
                message: `Failed to load custom provider plugin ${path.basename(filePath)}: ${e.message}`,
                stack: e.stack,
                context: { filePath },
            });
            console.error(`[mypensieve] ERROR: Failed to load custom provider plugin ${path.basename(filePath)}: ${e.message}`);
        }
    }
    return loadedCount;
}
/**
 * Convert a local filesystem path to a file:// URL for dynamic import.
 * Handles Windows drive letters correctly.
 */
function pathToFileURL(filePath) {
    const isWindows = process.platform === "win32";
    if (isWindows) {
        // On Windows, convert backslashes and add drive letter prefix
        const normalized = filePath.replace(/\\/g, "/");
        return `file:///${normalized.startsWith("/") ? normalized.slice(1) : normalized}`;
    }
    return `file://${filePath}`;
}
//# sourceMappingURL=plugin-loader.js.map