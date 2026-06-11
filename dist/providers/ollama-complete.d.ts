export interface OllamaCompleteOptions {
    host?: string;
    model: string;
    system?: string;
    prompt: string;
    /** When true, requests JSON-formatted output (Ollama native). */
    json?: boolean;
    /** Request timeout in ms. Default 120s. */
    timeoutMs?: number;
}
export interface OllamaCompleteResult {
    ok: boolean;
    text: string;
    error?: string;
}
/**
 * Hard cap on the text we return from a one-shot completion. Guards against a
 * rogue / misconfigured model streaming megabytes of output into JSON.parse
 * downstream. 256KB is well above any structured extraction response.
 */
export declare const MAX_COMPLETION_BYTES: number;
/**
 * One-shot, non-streaming completion via Ollama's native /api/chat endpoint.
 * Used by the memory extractor (and any other batch job that needs a simple
 * synchronous completion outside of Pi's session/registry plumbing).
 */
export declare function ollamaComplete(opts: OllamaCompleteOptions): Promise<OllamaCompleteResult>;
//# sourceMappingURL=ollama-complete.d.ts.map