/**
 * MyPensieve providers module.
 *
 * This module manages LLM provider registration and discovery.
 * It supports:
 * - Built-in providers: ollama, anthropic, openai, openrouter
 * - Custom providers: registered at runtime via registerCustomProvider()
 * - Plugin auto-loading: from ~/.mypensieve/providers/*.js
 *
 * @module providers
 */
export { BUILTIN_PROVIDERS, getSupportedProviders, registerCustomProvider, registerProviderByName, registerProviderWithModels, isProviderSupported, } from "./factory.js";
export type { BuiltinProvider } from "./factory.js";
export { buildCompleteFn, registerCustomCompleteFn, UnsupportedExtractorProviderError, } from "./complete-factory.js";
export { loadCustomProviders } from "./plugin-loader.js";
export type { CustomProviderAPI } from "./plugin-loader.js";
export { readProviderApiKey, hasProviderApiKey, } from "./secrets.js";
export { probeOllama, getOllamaHost, filterCloudModels, filterEmbeddingModels, registerOllamaProvider, renderOllamaSetupHelp, } from "./ollama.js";
export type { OllamaTagEntry, OllamaProbeResult } from "./ollama.js";
export { registerOpenAIProvider } from "./openai.js";
export { registerAnthropicProvider } from "./anthropic.js";
export { registerOpenRouterProvider } from "./openrouter.js";
export { buildRegistrationPlan, executeRegistrationPlan } from "./multi-register.js";
export type { RegistrationPlan } from "./multi-register.js";
export type { ProviderRegistrationOptions, RegisterProviderFn, CompleteFn, CompleteFnFactory, } from "./types.js";
//# sourceMappingURL=index.d.ts.map