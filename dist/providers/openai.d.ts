import type { ProviderRegistrationOptions } from "./types.js";
/**
 * Register one or more OpenAI models into Pi's ModelRegistry.
 *
 * Uses the OpenAI Completions API (`api: "openai-completions"`).
 * API key from https://platform.openai.com/api-keys
 */
export declare function registerOpenAIProvider({ registry, modelIds, apiKey, }: ProviderRegistrationOptions): void;
//# sourceMappingURL=openai.d.ts.map