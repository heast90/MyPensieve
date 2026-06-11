import { z } from "zod";
export declare const OperatorSchema: z.ZodObject<{
    name: z.ZodString;
    timezone: z.ZodString;
    working_hours: z.ZodOptional<z.ZodObject<{
        start: z.ZodString;
        end: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        end: string;
        start: string;
    }, {
        end: string;
        start: string;
    }>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    timezone: string;
    working_hours?: {
        end: string;
        start: string;
    } | undefined;
}, {
    name: string;
    timezone: string;
    working_hours?: {
        end: string;
        start: string;
    } | undefined;
}>;
export declare const TierHintSchema: z.ZodEnum<["cheap", "mid", "deep"]>;
export type TierHint = z.infer<typeof TierHintSchema>;
/**
 * Tier routing is the LEGACY fallback layer kept for back-compat with older configs.
 * Primary routing is `default_model` + optional `agent_models`. Tier routing is only
 * consulted when neither is set.
 */
export declare const TierRoutingSchema: z.ZodObject<{
    default: z.ZodString;
    cheap: z.ZodOptional<z.ZodString>;
    mid: z.ZodOptional<z.ZodString>;
    deep: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    default: string;
    cheap?: string | undefined;
    mid?: string | undefined;
    deep?: string | undefined;
}, {
    default: string;
    cheap?: string | undefined;
    mid?: string | undefined;
    deep?: string | undefined;
}>;
export declare const PersonaModeSchema: z.ZodEnum<["questionnaire", "freeform", "skip"]>;
export type PersonaMode = z.infer<typeof PersonaModeSchema>;
export declare const AgentPersonaSchema: z.ZodObject<{
    /** Display name of the agent (e.g. "Pensieve", "Jarvis") */
    name: z.ZodString;
    /** The full identity prompt injected as a system message on every session */
    identity_prompt: z.ZodString;
    /** Personality style key for greeting selection (e.g. "formal", "casual", "snarky") */
    personality: z.ZodOptional<z.ZodString>;
    /** When the persona was created/last updated (ISO string) */
    created_at: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    name: string;
    identity_prompt: string;
    created_at?: string | undefined;
    personality?: string | undefined;
}, {
    name: string;
    identity_prompt: string;
    created_at?: string | undefined;
    personality?: string | undefined;
}>;
export type AgentPersona = z.infer<typeof AgentPersonaSchema>;
export declare const EmbeddingsSchema: z.ZodObject<{
    enabled: z.ZodBoolean;
    provider: z.ZodOptional<z.ZodString>;
    model: z.ZodOptional<z.ZodString>;
    base_url: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    enabled: boolean;
    provider?: string | undefined;
    model?: string | undefined;
    base_url?: string | undefined;
}, {
    enabled: boolean;
    provider?: string | undefined;
    model?: string | undefined;
    base_url?: string | undefined;
}>;
export declare const DailyLogSchema: z.ZodObject<{
    enabled: z.ZodBoolean;
    cron: z.ZodDefault<z.ZodString>;
    channel: z.ZodDefault<z.ZodString>;
    auto_prompt_next_morning_if_missed: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    cron: string;
    enabled: boolean;
    channel: string;
    auto_prompt_next_morning_if_missed: boolean;
}, {
    enabled: boolean;
    cron?: string | undefined;
    channel?: string | undefined;
    auto_prompt_next_morning_if_missed?: boolean | undefined;
}>;
export declare const BackupSchema: z.ZodObject<{
    enabled: z.ZodBoolean;
    cron: z.ZodDefault<z.ZodString>;
    retention_days: z.ZodDefault<z.ZodNumber>;
    destinations: z.ZodArray<z.ZodObject<{
        type: z.ZodEnum<["local", "rsync"]>;
        path: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        path: string;
        type: "local" | "rsync";
    }, {
        path: string;
        type: "local" | "rsync";
    }>, "many">;
    include_secrets: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    cron: string;
    enabled: boolean;
    retention_days: number;
    destinations: {
        path: string;
        type: "local" | "rsync";
    }[];
    include_secrets: boolean;
}, {
    enabled: boolean;
    destinations: {
        path: string;
        type: "local" | "rsync";
    }[];
    cron?: string | undefined;
    retention_days?: number | undefined;
    include_secrets?: boolean | undefined;
}>;
export declare const ChannelConfigSchema: z.ZodObject<{
    enabled: z.ZodBoolean;
    tool_escape_hatch: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    enabled: boolean;
    tool_escape_hatch: boolean;
}, {
    enabled: boolean;
    tool_escape_hatch?: boolean | undefined;
}>;
export declare const TelegramChannelConfigSchema: z.ZodObject<{
    enabled: z.ZodBoolean;
} & {
    tool_escape_hatch: z.ZodDefault<z.ZodLiteral<false>>;
    allowed_peers: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
    allow_groups: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    enabled: boolean;
    tool_escape_hatch: false;
    allowed_peers: string[];
    allow_groups: boolean;
}, {
    enabled: boolean;
    tool_escape_hatch?: false | undefined;
    allowed_peers?: string[] | undefined;
    allow_groups?: boolean | undefined;
}>;
export declare const ChannelsSchema: z.ZodObject<{
    cli: z.ZodDefault<z.ZodObject<{
        enabled: z.ZodBoolean;
        tool_escape_hatch: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        enabled: boolean;
        tool_escape_hatch: boolean;
    }, {
        enabled: boolean;
        tool_escape_hatch?: boolean | undefined;
    }>>;
    telegram: z.ZodDefault<z.ZodObject<{
        enabled: z.ZodBoolean;
    } & {
        tool_escape_hatch: z.ZodDefault<z.ZodLiteral<false>>;
        allowed_peers: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
        allow_groups: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        enabled: boolean;
        tool_escape_hatch: false;
        allowed_peers: string[];
        allow_groups: boolean;
    }, {
        enabled: boolean;
        tool_escape_hatch?: false | undefined;
        allowed_peers?: string[] | undefined;
        allow_groups?: boolean | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    cli: {
        enabled: boolean;
        tool_escape_hatch: boolean;
    };
    telegram: {
        enabled: boolean;
        tool_escape_hatch: false;
        allowed_peers: string[];
        allow_groups: boolean;
    };
}, {
    cli?: {
        enabled: boolean;
        tool_escape_hatch?: boolean | undefined;
    } | undefined;
    telegram?: {
        enabled: boolean;
        tool_escape_hatch?: false | undefined;
        allowed_peers?: string[] | undefined;
        allow_groups?: boolean | undefined;
    } | undefined;
}>;
export declare const ExtractorSchema: z.ZodObject<{
    cron: z.ZodDefault<z.ZodString>;
    /**
     * Run the synthesizer (de-dup decisions, aggregate persona deltas) in
     * report-only mode after the nightly extraction. Set to false to skip.
     */
    synthesize_after: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    cron: string;
    synthesize_after: boolean;
}, {
    cron?: string | undefined;
    synthesize_after?: boolean | undefined;
}>;
export declare const SecuritySchema: z.ZodObject<{
    /**
     * Policy for the `dispatch` verb when an agent runs in a daemon/unattended
     * context (no human-driven confirm provider available). "deny" blocks all
     * destructive dispatches (safest). "allow" approves automatically (only
     * for trusted automation pipelines). "require_provider" throws if a
     * confirm provider is missing.
     */
    daemon_confirm_policy: z.ZodDefault<z.ZodEnum<["deny", "allow", "require_provider"]>>;
}, "strip", z.ZodTypeAny, {
    daemon_confirm_policy: "deny" | "allow" | "require_provider";
}, {
    daemon_confirm_policy?: "deny" | "allow" | "require_provider" | undefined;
}>;
export type SecurityConfig = z.infer<typeof SecuritySchema>;
/**
 * 单个自定义 Provider 的配置格式。
 * 适用于任何 OpenAI 兼容 API 的服务。
 */
export declare const CustomProviderEntrySchema: z.ZodObject<{
    /** Provider 名称，用于 config 中的 "provider/modelId" 格式 */
    name: z.ZodString;
    /** API 基础地址，如 "https://api.deepseek.com/v1" */
    baseUrl: z.ZodString;
    /** API 格式，默认 "openai-completions" */
    api: z.ZodDefault<z.ZodString>;
    /** 模型 ID 列表，如 ["deepseek-chat", "deepseek-coder"] */
    models: z.ZodArray<z.ZodString, "many">;
    /** 上下文窗口大小（默认 128000） */
    contextWindow: z.ZodDefault<z.ZodNumber>;
    /** 最大输出 token（默认 32768） */
    maxTokens: z.ZodDefault<z.ZodNumber>;
    /** 是否为推理模型（如 o1, deepseek-reasoner） */
    reasoning: z.ZodDefault<z.ZodBoolean>;
    /** 额外 HTTP 请求头（可选） */
    extraHeaders: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    name: string;
    baseUrl: string;
    api: string;
    models: string[];
    contextWindow: number;
    maxTokens: number;
    reasoning: boolean;
    extraHeaders?: Record<string, string> | undefined;
}, {
    name: string;
    baseUrl: string;
    models: string[];
    api?: string | undefined;
    contextWindow?: number | undefined;
    maxTokens?: number | undefined;
    reasoning?: boolean | undefined;
    extraHeaders?: Record<string, string> | undefined;
}>;
export type CustomProviderEntry = z.infer<typeof CustomProviderEntrySchema>;
export declare const ConfigSchema: z.ZodObject<{
    version: z.ZodLiteral<1>;
    operator: z.ZodObject<{
        name: z.ZodString;
        timezone: z.ZodString;
        working_hours: z.ZodOptional<z.ZodObject<{
            start: z.ZodString;
            end: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            end: string;
            start: string;
        }, {
            end: string;
            start: string;
        }>>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        timezone: string;
        working_hours?: {
            end: string;
            start: string;
        } | undefined;
    }, {
        name: string;
        timezone: string;
        working_hours?: {
            end: string;
            start: string;
        } | undefined;
    }>;
    /**
     * Primary default model in "provider/modelId" format.
     * When set, takes priority over `tier_routing.default`.
     */
    default_model: z.ZodOptional<z.ZodString>;
    /**
     * Optional per-agent model overrides keyed by agent name.
     * Each value is a "provider/modelId" string.
     */
    agent_models: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    /** Persona seeding mode chosen during init. */
    persona_mode: z.ZodOptional<z.ZodEnum<["questionnaire", "freeform", "skip"]>>;
    /** Agent identity - injected as system prompt on every session. */
    agent_persona: z.ZodOptional<z.ZodObject<{
        /** Display name of the agent (e.g. "Pensieve", "Jarvis") */
        name: z.ZodString;
        /** The full identity prompt injected as a system message on every session */
        identity_prompt: z.ZodString;
        /** Personality style key for greeting selection (e.g. "formal", "casual", "snarky") */
        personality: z.ZodOptional<z.ZodString>;
        /** When the persona was created/last updated (ISO string) */
        created_at: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        identity_prompt: string;
        created_at?: string | undefined;
        personality?: string | undefined;
    }, {
        name: string;
        identity_prompt: string;
        created_at?: string | undefined;
        personality?: string | undefined;
    }>>;
    tier_routing: z.ZodObject<{
        default: z.ZodString;
        cheap: z.ZodOptional<z.ZodString>;
        mid: z.ZodOptional<z.ZodString>;
        deep: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        default: string;
        cheap?: string | undefined;
        mid?: string | undefined;
        deep?: string | undefined;
    }, {
        default: string;
        cheap?: string | undefined;
        mid?: string | undefined;
        deep?: string | undefined;
    }>;
    embeddings: z.ZodDefault<z.ZodObject<{
        enabled: z.ZodBoolean;
        provider: z.ZodOptional<z.ZodString>;
        model: z.ZodOptional<z.ZodString>;
        base_url: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        enabled: boolean;
        provider?: string | undefined;
        model?: string | undefined;
        base_url?: string | undefined;
    }, {
        enabled: boolean;
        provider?: string | undefined;
        model?: string | undefined;
        base_url?: string | undefined;
    }>>;
    daily_log: z.ZodDefault<z.ZodObject<{
        enabled: z.ZodBoolean;
        cron: z.ZodDefault<z.ZodString>;
        channel: z.ZodDefault<z.ZodString>;
        auto_prompt_next_morning_if_missed: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        cron: string;
        enabled: boolean;
        channel: string;
        auto_prompt_next_morning_if_missed: boolean;
    }, {
        enabled: boolean;
        cron?: string | undefined;
        channel?: string | undefined;
        auto_prompt_next_morning_if_missed?: boolean | undefined;
    }>>;
    backup: z.ZodObject<{
        enabled: z.ZodBoolean;
        cron: z.ZodDefault<z.ZodString>;
        retention_days: z.ZodDefault<z.ZodNumber>;
        destinations: z.ZodArray<z.ZodObject<{
            type: z.ZodEnum<["local", "rsync"]>;
            path: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            path: string;
            type: "local" | "rsync";
        }, {
            path: string;
            type: "local" | "rsync";
        }>, "many">;
        include_secrets: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        cron: string;
        enabled: boolean;
        retention_days: number;
        destinations: {
            path: string;
            type: "local" | "rsync";
        }[];
        include_secrets: boolean;
    }, {
        enabled: boolean;
        destinations: {
            path: string;
            type: "local" | "rsync";
        }[];
        cron?: string | undefined;
        retention_days?: number | undefined;
        include_secrets?: boolean | undefined;
    }>;
    channels: z.ZodDefault<z.ZodObject<{
        cli: z.ZodDefault<z.ZodObject<{
            enabled: z.ZodBoolean;
            tool_escape_hatch: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            enabled: boolean;
            tool_escape_hatch: boolean;
        }, {
            enabled: boolean;
            tool_escape_hatch?: boolean | undefined;
        }>>;
        telegram: z.ZodDefault<z.ZodObject<{
            enabled: z.ZodBoolean;
        } & {
            tool_escape_hatch: z.ZodDefault<z.ZodLiteral<false>>;
            allowed_peers: z.ZodDefault<z.ZodArray<z.ZodString, "many">>;
            allow_groups: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            enabled: boolean;
            tool_escape_hatch: false;
            allowed_peers: string[];
            allow_groups: boolean;
        }, {
            enabled: boolean;
            tool_escape_hatch?: false | undefined;
            allowed_peers?: string[] | undefined;
            allow_groups?: boolean | undefined;
        }>>;
    }, "strip", z.ZodTypeAny, {
        cli: {
            enabled: boolean;
            tool_escape_hatch: boolean;
        };
        telegram: {
            enabled: boolean;
            tool_escape_hatch: false;
            allowed_peers: string[];
            allow_groups: boolean;
        };
    }, {
        cli?: {
            enabled: boolean;
            tool_escape_hatch?: boolean | undefined;
        } | undefined;
        telegram?: {
            enabled: boolean;
            tool_escape_hatch?: false | undefined;
            allowed_peers?: string[] | undefined;
            allow_groups?: boolean | undefined;
        } | undefined;
    }>>;
    extractor: z.ZodDefault<z.ZodObject<{
        cron: z.ZodDefault<z.ZodString>;
        /**
         * Run the synthesizer (de-dup decisions, aggregate persona deltas) in
         * report-only mode after the nightly extraction. Set to false to skip.
         */
        synthesize_after: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        cron: string;
        synthesize_after: boolean;
    }, {
        cron?: string | undefined;
        synthesize_after?: boolean | undefined;
    }>>;
    security: z.ZodDefault<z.ZodObject<{
        /**
         * Policy for the `dispatch` verb when an agent runs in a daemon/unattended
         * context (no human-driven confirm provider available). "deny" blocks all
         * destructive dispatches (safest). "allow" approves automatically (only
         * for trusted automation pipelines). "require_provider" throws if a
         * confirm provider is missing.
         */
        daemon_confirm_policy: z.ZodDefault<z.ZodEnum<["deny", "allow", "require_provider"]>>;
    }, "strip", z.ZodTypeAny, {
        daemon_confirm_policy: "deny" | "allow" | "require_provider";
    }, {
        daemon_confirm_policy?: "deny" | "allow" | "require_provider" | undefined;
    }>>;
    custom_providers: z.ZodDefault<z.ZodArray<z.ZodObject<{
        /** Provider 名称，用于 config 中的 "provider/modelId" 格式 */
        name: z.ZodString;
        /** API 基础地址，如 "https://api.deepseek.com/v1" */
        baseUrl: z.ZodString;
        /** API 格式，默认 "openai-completions" */
        api: z.ZodDefault<z.ZodString>;
        /** 模型 ID 列表，如 ["deepseek-chat", "deepseek-coder"] */
        models: z.ZodArray<z.ZodString, "many">;
        /** 上下文窗口大小（默认 128000） */
        contextWindow: z.ZodDefault<z.ZodNumber>;
        /** 最大输出 token（默认 32768） */
        maxTokens: z.ZodDefault<z.ZodNumber>;
        /** 是否为推理模型（如 o1, deepseek-reasoner） */
        reasoning: z.ZodDefault<z.ZodBoolean>;
        /** 额外 HTTP 请求头（可选） */
        extraHeaders: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        baseUrl: string;
        api: string;
        models: string[];
        contextWindow: number;
        maxTokens: number;
        reasoning: boolean;
        extraHeaders?: Record<string, string> | undefined;
    }, {
        name: string;
        baseUrl: string;
        models: string[];
        api?: string | undefined;
        contextWindow?: number | undefined;
        maxTokens?: number | undefined;
        reasoning?: boolean | undefined;
        extraHeaders?: Record<string, string> | undefined;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    operator: {
        name: string;
        timezone: string;
        working_hours?: {
            end: string;
            start: string;
        } | undefined;
    };
    version: 1;
    tier_routing: {
        default: string;
        cheap?: string | undefined;
        mid?: string | undefined;
        deep?: string | undefined;
    };
    embeddings: {
        enabled: boolean;
        provider?: string | undefined;
        model?: string | undefined;
        base_url?: string | undefined;
    };
    daily_log: {
        cron: string;
        enabled: boolean;
        channel: string;
        auto_prompt_next_morning_if_missed: boolean;
    };
    backup: {
        cron: string;
        enabled: boolean;
        retention_days: number;
        destinations: {
            path: string;
            type: "local" | "rsync";
        }[];
        include_secrets: boolean;
    };
    channels: {
        cli: {
            enabled: boolean;
            tool_escape_hatch: boolean;
        };
        telegram: {
            enabled: boolean;
            tool_escape_hatch: false;
            allowed_peers: string[];
            allow_groups: boolean;
        };
    };
    extractor: {
        cron: string;
        synthesize_after: boolean;
    };
    security: {
        daemon_confirm_policy: "deny" | "allow" | "require_provider";
    };
    custom_providers: {
        name: string;
        baseUrl: string;
        api: string;
        models: string[];
        contextWindow: number;
        maxTokens: number;
        reasoning: boolean;
        extraHeaders?: Record<string, string> | undefined;
    }[];
    default_model?: string | undefined;
    agent_models?: Record<string, string> | undefined;
    persona_mode?: "questionnaire" | "freeform" | "skip" | undefined;
    agent_persona?: {
        name: string;
        identity_prompt: string;
        created_at?: string | undefined;
        personality?: string | undefined;
    } | undefined;
}, {
    operator: {
        name: string;
        timezone: string;
        working_hours?: {
            end: string;
            start: string;
        } | undefined;
    };
    version: 1;
    tier_routing: {
        default: string;
        cheap?: string | undefined;
        mid?: string | undefined;
        deep?: string | undefined;
    };
    backup: {
        enabled: boolean;
        destinations: {
            path: string;
            type: "local" | "rsync";
        }[];
        cron?: string | undefined;
        retention_days?: number | undefined;
        include_secrets?: boolean | undefined;
    };
    default_model?: string | undefined;
    agent_models?: Record<string, string> | undefined;
    persona_mode?: "questionnaire" | "freeform" | "skip" | undefined;
    agent_persona?: {
        name: string;
        identity_prompt: string;
        created_at?: string | undefined;
        personality?: string | undefined;
    } | undefined;
    embeddings?: {
        enabled: boolean;
        provider?: string | undefined;
        model?: string | undefined;
        base_url?: string | undefined;
    } | undefined;
    daily_log?: {
        enabled: boolean;
        cron?: string | undefined;
        channel?: string | undefined;
        auto_prompt_next_morning_if_missed?: boolean | undefined;
    } | undefined;
    channels?: {
        cli?: {
            enabled: boolean;
            tool_escape_hatch?: boolean | undefined;
        } | undefined;
        telegram?: {
            enabled: boolean;
            tool_escape_hatch?: false | undefined;
            allowed_peers?: string[] | undefined;
            allow_groups?: boolean | undefined;
        } | undefined;
    } | undefined;
    extractor?: {
        cron?: string | undefined;
        synthesize_after?: boolean | undefined;
    } | undefined;
    security?: {
        daemon_confirm_policy?: "deny" | "allow" | "require_provider" | undefined;
    } | undefined;
    custom_providers?: {
        name: string;
        baseUrl: string;
        models: string[];
        api?: string | undefined;
        contextWindow?: number | undefined;
        maxTokens?: number | undefined;
        reasoning?: boolean | undefined;
        extraHeaders?: Record<string, string> | undefined;
    }[] | undefined;
}>;
export type Config = z.infer<typeof ConfigSchema>;
export type Operator = z.infer<typeof OperatorSchema>;
export type TierRouting = z.infer<typeof TierRoutingSchema>;
/**
 * Resolve the effective default model for a config.
 * Priority: default_model → tier_routing.default.
 * Throws if neither is usable.
 */
export declare function resolveDefaultModel(config: Config): string;
/**
 * Parse a "provider/modelId" string into its parts.
 * Model IDs may contain slashes themselves; only the first slash is treated as the separator.
 */
export declare function parseModelString(s: string): {
    provider: string;
    modelId: string;
};
export type Embeddings = z.infer<typeof EmbeddingsSchema>;
export type DailyLogConfig = z.infer<typeof DailyLogSchema>;
export type BackupConfig = z.infer<typeof BackupSchema>;
export type ChannelConfig = z.infer<typeof ChannelConfigSchema>;
export type Channels = z.infer<typeof ChannelsSchema>;
//# sourceMappingURL=schema.d.ts.map