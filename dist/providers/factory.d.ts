import type { ModelRegistry } from "@mariozechner/pi-coding-agent";
import { registerCustomProvider as _registerCustom } from "./custom-provider-system.js";
/**
 * Supported provider names. Adding a new provider means:
 * 1. Create src/providers/{name}.ts with a RegisterProviderFn export
 * 2. Add the import + entry to REGISTRARS below
 * 3. Add the provider to this list
 */
export declare const SUPPORTED_PROVIDERS: readonly ["ollama", "anthropic", "openrouter", "openai"];
export type SupportedProvider = (typeof SUPPORTED_PROVIDERS)[number];
/**
 * Register a single model for a provider into Pi's ModelRegistry.
 * Convenience wrapper that calls registerProviderWithModels with one model.
 */
export declare function registerProviderByName(name: string, registry: ModelRegistry, modelId: string, apiKey: string): void;
/**
 * Register one or more models for a provider into Pi's ModelRegistry.
 *
 * Pi's registerProvider replaces all models when `models` is provided,
 * so when multiple agents use different models from the same provider,
 * all model IDs must be batched into a single call.
 *
 * @throws Error if the provider is not in REGISTRARS
 */
export declare function registerProviderWithModels(name: string, registry: ModelRegistry, modelIds: string[], apiKey: string): void;
/**
 * Check whether a provider name is supported.
 */
export declare function isProviderSupported(name: string): name is SupportedProvider;
/**
 * Get the full list of supported provider names (built-in + custom).
 * [扩展] 新增函数
 */
export declare function getSupportedProviders(): string[];
/**
 * Register a custom provider at runtime.
 * [扩展] 新增函数，透传至自定义系统
 */
export declare const registerCustomProvider: typeof _registerCustom;
//# sourceMappingURL=factory.d.ts.map