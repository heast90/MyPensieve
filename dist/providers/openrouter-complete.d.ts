export interface OpenRouterCompleteOptions {
    apiKey: string;
    model: string;
    system?: string;
    prompt: string;
    json?: boolean;
    timeoutMs?: number;
}
/**
 * OpenRouter uses the OpenAI Chat Completions wire format with a different
 * base URL. Reuse the OpenAI shim with a baseUrl override.
 */
export declare function openrouterComplete(opts: OpenRouterCompleteOptions): Promise<import("./openai-complete.js").OpenAICompleteResult>;
//# sourceMappingURL=openrouter-complete.d.ts.map