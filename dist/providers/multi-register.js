import { parseModelString } from "../config/schema.js";
import { isProviderSupported, registerProviderWithModels } from "./factory.js";
import { readProviderApiKey } from "./secrets.js";
/**
 * Build a registration plan from config. Does not perform registration -
 * just collects what needs to be registered and resolves API keys.
 */
export function buildRegistrationPlan(config) {
    const providers = {};
    const apiKeys = {};
    const warnings = [];
    // Collect all model strings: default + per-agent overrides
    const modelStrings = [];
    if (config.default_model)
        modelStrings.push(config.default_model);
    if (config.agent_models) {
        for (const model of Object.values(config.agent_models)) {
            if (model)
                modelStrings.push(model);
        }
    }
    // Deduplicate and group by provider
    const seen = new Set();
    for (const ms of modelStrings) {
        if (seen.has(ms))
            continue;
        seen.add(ms);
        try {
            const { provider, modelId } = parseModelString(ms);
            if (!isProviderSupported(provider)) {
                warnings.push(`Unsupported provider '${provider}' in model '${ms}' - skipping`);
                continue;
            }
            if (!providers[provider])
                providers[provider] = [];
            if (!providers[provider].includes(modelId)) {
                providers[provider].push(modelId);
            }
        }
        catch {
            warnings.push(`Invalid model string '${ms}' - skipping`);
        }
    }
    // Resolve API keys for each provider
    for (const provider of Object.keys(providers)) {
        if (provider === "ollama") {
            apiKeys[provider] = "";
            continue;
        }
        try {
            apiKeys[provider] = readProviderApiKey(provider);
        }
        catch (err) {
            const e = err instanceof Error ? err : new Error(String(err));
            warnings.push(`API key missing for '${provider}': ${e.message}`);
        }
    }
    return { providers, apiKeys, warnings };
}
/**
 * Register all providers from a registration plan into Pi's ModelRegistry.
 * Skips providers with missing API keys (logged as warnings in the plan).
 */
export function executeRegistrationPlan(plan, registry) {
    for (const [provider, modelIds] of Object.entries(plan.providers)) {
        const apiKey = plan.apiKeys[provider];
        if (apiKey === undefined)
            continue; // Missing key - skip
        registerProviderWithModels(provider, registry, modelIds, apiKey);
    }
}
//# sourceMappingURL=multi-register.js.map