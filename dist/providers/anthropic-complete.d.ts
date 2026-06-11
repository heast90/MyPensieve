export interface AnthropicCompleteOptions {
    apiKey: string;
    model: string;
    system?: string;
    prompt: string;
    /** Request JSON-shaped output by appending a strict instruction to the system prompt. */
    json?: boolean;
    timeoutMs?: number;
    maxTokens?: number;
}
export interface AnthropicCompleteResult {
    ok: boolean;
    text: string;
    error?: string;
}
/**
 * One-shot, non-streaming completion via Anthropic Messages API.
 * Mirrors the ollamaComplete contract so the extractor's CompleteFn abstraction
 * can drop this in as a provider-specific shim.
 */
export declare function anthropicComplete(opts: AnthropicCompleteOptions): Promise<AnthropicCompleteResult>;
//# sourceMappingURL=anthropic-complete.d.ts.map