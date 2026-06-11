import type { ModelRegistry } from "@mariozechner/pi-coding-agent";
export interface OllamaTagEntry {
    name: string;
    model: string;
    remote_host?: string;
    remote_model?: string;
    size?: number;
}
export interface OllamaProbeResult {
    ok: boolean;
    host: string;
    models: OllamaTagEntry[];
    error?: string;
}
/**
 * Resolve the Ollama host URL. Honors OLLAMA_HOST env var (bare host or full URL).
 */
export declare function getOllamaHost(): string;
/**
 * Probe the local Ollama daemon and return the list of installed models.
 * Does not throw on connection errors - returns `ok: false` instead so callers
 * can render a clean install/start prompt.
 */
export declare function probeOllama(host?: string): Promise<OllamaProbeResult>;
/**
 * Identify cloud-backed models in an Ollama model list.
 * Ollama marks cloud models with either a ':cloud' name suffix or a remote_host field.
 */
export declare function filterCloudModels(models: OllamaTagEntry[]): OllamaTagEntry[];
/**
 * Identify local embedding models in an Ollama model list.
 *
 * Heuristics (conservative - prefers false-negative over false-positive so we
 * don't accidentally recommend a chat model for embeddings):
 *   - name contains "embed" (covers nomic-embed-text, mxbai-embed-large, bge-*-embed, etc.)
 *   - OR family includes "bert" (nomic-bert, bert-large, etc.)
 * Cloud-tagged models are excluded because embeddings should stay local to
 * avoid per-query API cost.
 */
export declare function filterEmbeddingModels(models: OllamaTagEntry[]): OllamaTagEntry[];
/**
 * Register the Ollama provider with Pi's ModelRegistry using the chosen models.
 *
 * The local Ollama daemon handles cloud auth transparently via `ollama signin`.
 * Ollama's OpenAI-compat endpoint requires an API key field but ignores its value,
 * so we pass the conventional placeholder `"ollama"`.
 *
 * Compat overrides are explicit because Pi's auto-detection (which runs against
 * `localhost:11434`) picks OpenAI-style defaults (`max_completion_tokens`,
 * `developer` role, `/responses` store support) that Ollama's implementation
 * does not accept.
 *
 * @param registry Pi's ModelRegistry instance
 * @param host Ollama daemon base URL (e.g. http://localhost:11434)
 * @param modelIds Ollama model ids (e.g. ["nemotron-3-super:cloud"])
 */
export declare function registerOllamaProvider(registry: ModelRegistry, host: string, modelIds: string[]): void;
/**
 * Render a user-facing error message with install/signin steps.
 * Used when the daemon probe fails or no cloud models are signed in.
 */
export declare function renderOllamaSetupHelp(reason: "not-running" | "no-cloud-models", host: string): string;
//# sourceMappingURL=ollama.d.ts.map