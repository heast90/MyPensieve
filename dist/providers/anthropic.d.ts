import type { ProviderRegistrationOptions } from "./types.js";
/**
 * Register one or more Anthropic models into Pi's ModelRegistry.
 *
 * Uses the Anthropic Messages API (`api: "anthropic-messages"`).
 * API key is read from ~/.mypensieve/.secrets/anthropic.json.
 */
export declare function registerAnthropicProvider({ registry, modelIds, apiKey, }: ProviderRegistrationOptions): void;
//# sourceMappingURL=anthropic.d.ts.map