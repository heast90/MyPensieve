export interface OpenAICompleteOptions {
    apiKey: string;
    model: string;
    system?: string;
    prompt: string;
    json?: boolean;
    timeoutMs?: number;
    baseUrl?: string;
}
export interface OpenAICompleteResult {
    ok: boolean;
    text: string;
    error?: string;
}
/**
 * One-shot, non-streaming completion via the OpenAI Chat Completions API.
 * Also used as the base implementation for OpenRouter via baseUrl override.
 */
export declare function openaiComplete(opts: OpenAICompleteOptions): Promise<OpenAICompleteResult>;
//# sourceMappingURL=openai-complete.d.ts.map