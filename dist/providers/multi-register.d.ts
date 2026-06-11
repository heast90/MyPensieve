/**
 * Multi-provider registration.
 *
 * Collects all unique provider/model pairs from config (default_model +
 * agent_models), groups models by provider, and registers each provider
 * once with all its models batched together.
 *
 * Pi's registerProvider replaces all models when `models` is provided,
 * so batching is required to avoid overwriting models from the same provider.
 */
import type { ModelRegistry } from "@mariozechner/pi-coding-agent";
import type { Config } from "../config/schema.js";
export interface RegistrationPlan {
    /** Provider name -> list of model IDs to register */
    providers: Record<string, string[]>;
    /** Provider name -> API key (empty for Ollama) */
    apiKeys: Record<string, string>;
    /** Warnings (e.g. unsupported provider, missing API key) */
    warnings: string[];
}
/**
 * Build a registration plan from config. Does not perform registration -
 * just collects what needs to be registered and resolves API keys.
 */
export declare function buildRegistrationPlan(config: Config): RegistrationPlan;
/**
 * Register all providers from a registration plan into Pi's ModelRegistry.
 * Skips providers with missing API keys (logged as warnings in the plan).
 */
export declare function executeRegistrationPlan(plan: RegistrationPlan, registry: ModelRegistry): void;
//# sourceMappingURL=multi-register.d.ts.map