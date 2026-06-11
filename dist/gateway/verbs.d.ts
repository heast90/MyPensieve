import { z } from "zod";
export declare const RecallArgsSchema: z.ZodObject<{
    query: z.ZodString;
    layers: z.ZodOptional<z.ZodArray<z.ZodEnum<["decisions", "threads", "persona", "semantic", "raw"]>, "many">>;
    project: z.ZodOptional<z.ZodString>;
    since: z.ZodOptional<z.ZodString>;
    limit: z.ZodOptional<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    query: string;
    project?: string | undefined;
    limit?: number | undefined;
    layers?: ("persona" | "decisions" | "threads" | "semantic" | "raw")[] | undefined;
    since?: string | undefined;
}, {
    query: string;
    project?: string | undefined;
    limit?: number | undefined;
    layers?: ("persona" | "decisions" | "threads" | "semantic" | "raw")[] | undefined;
    since?: string | undefined;
}>;
export declare const RecallResultSchema: z.ZodObject<{
    matches: z.ZodArray<z.ZodObject<{
        layer: z.ZodString;
        content: z.ZodString;
        confidence: z.ZodNumber;
        timestamp: z.ZodString;
        source: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        timestamp: string;
        content: string;
        confidence: number;
        layer: string;
        source?: string | undefined;
    }, {
        timestamp: string;
        content: string;
        confidence: number;
        layer: string;
        source?: string | undefined;
    }>, "many">;
}, "strip", z.ZodTypeAny, {
    matches: {
        timestamp: string;
        content: string;
        confidence: number;
        layer: string;
        source?: string | undefined;
    }[];
}, {
    matches: {
        timestamp: string;
        content: string;
        confidence: number;
        layer: string;
        source?: string | undefined;
    }[];
}>;
export declare const ResearchArgsSchema: z.ZodObject<{
    topic: z.ZodString;
    depth: z.ZodDefault<z.ZodEnum<["quick", "standard", "deep"]>>;
    max_sources: z.ZodDefault<z.ZodNumber>;
}, "strip", z.ZodTypeAny, {
    topic: string;
    depth: "deep" | "quick" | "standard";
    max_sources: number;
}, {
    topic: string;
    depth?: "deep" | "quick" | "standard" | undefined;
    max_sources?: number | undefined;
}>;
export declare const ResearchResultSchema: z.ZodObject<{
    synthesis: z.ZodString;
    citations: z.ZodArray<z.ZodObject<{
        index: z.ZodNumber;
        url: z.ZodString;
        title: z.ZodString;
        accessed: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        title: string;
        url: string;
        index: number;
        accessed: string;
    }, {
        title: string;
        url: string;
        index: number;
        accessed: string;
    }>, "many">;
    query_plan: z.ZodArray<z.ZodString, "many">;
}, "strip", z.ZodTypeAny, {
    synthesis: string;
    citations: {
        title: string;
        url: string;
        index: number;
        accessed: string;
    }[];
    query_plan: string[];
}, {
    synthesis: string;
    citations: {
        title: string;
        url: string;
        index: number;
        accessed: string;
    }[];
    query_plan: string[];
}>;
export declare const IngestArgsSchema: z.ZodObject<{
    source: z.ZodString;
    source_type: z.ZodOptional<z.ZodEnum<["file", "url", "audio", "video", "image"]>>;
    interactive: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    source: string;
    interactive: boolean;
    source_type?: "url" | "image" | "file" | "audio" | "video" | undefined;
}, {
    source: string;
    source_type?: "url" | "image" | "file" | "audio" | "video" | undefined;
    interactive?: boolean | undefined;
}>;
export declare const IngestResultSchema: z.ZodObject<{
    content: z.ZodString;
    source_type: z.ZodString;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
}, "strip", z.ZodTypeAny, {
    content: string;
    source_type: string;
    metadata?: Record<string, string> | undefined;
}, {
    content: string;
    source_type: string;
    metadata?: Record<string, string> | undefined;
}>;
export declare const MonitorArgsSchema: z.ZodObject<{
    target: z.ZodEnum<["cves", "packages", "github", "feeds", "cron", "backup"]>;
    scope: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    target: "cron" | "backup" | "cves" | "packages" | "github" | "feeds";
    scope?: string | undefined;
}, {
    target: "cron" | "backup" | "cves" | "packages" | "github" | "feeds";
    scope?: string | undefined;
}>;
export declare const MonitorResultSchema: z.ZodObject<{
    deltas: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodString;
        summary: z.ZodString;
        severity: z.ZodOptional<z.ZodString>;
        timestamp: z.ZodString;
        details: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        timestamp: string;
        type: string;
        summary: string;
        details?: Record<string, unknown> | undefined;
        severity?: string | undefined;
    }, {
        id: string;
        timestamp: string;
        type: string;
        summary: string;
        details?: Record<string, unknown> | undefined;
        severity?: string | undefined;
    }>, "many">;
    last_checked: z.ZodString;
}, "strip", z.ZodTypeAny, {
    deltas: {
        id: string;
        timestamp: string;
        type: string;
        summary: string;
        details?: Record<string, unknown> | undefined;
        severity?: string | undefined;
    }[];
    last_checked: string;
}, {
    deltas: {
        id: string;
        timestamp: string;
        type: string;
        summary: string;
        details?: Record<string, unknown> | undefined;
        severity?: string | undefined;
    }[];
    last_checked: string;
}>;
export declare const JournalArgsSchema: z.ZodObject<{
    action: z.ZodEnum<["write", "read", "trends", "review"]>;
    date: z.ZodOptional<z.ZodString>;
    entry: z.ZodOptional<z.ZodObject<{
        wins: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        blockers: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        mood_score: z.ZodOptional<z.ZodNumber>;
        mood_text: z.ZodOptional<z.ZodString>;
        energy_score: z.ZodOptional<z.ZodNumber>;
        energy_text: z.ZodOptional<z.ZodString>;
        remember_tomorrow: z.ZodOptional<z.ZodString>;
        weekly_review_flag: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        wins?: string[] | undefined;
        blockers?: string[] | undefined;
        mood_score?: number | undefined;
        mood_text?: string | undefined;
        energy_score?: number | undefined;
        energy_text?: string | undefined;
        remember_tomorrow?: string | undefined;
        weekly_review_flag?: boolean | undefined;
    }, {
        wins?: string[] | undefined;
        blockers?: string[] | undefined;
        mood_score?: number | undefined;
        mood_text?: string | undefined;
        energy_score?: number | undefined;
        energy_text?: string | undefined;
        remember_tomorrow?: string | undefined;
        weekly_review_flag?: boolean | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    action: "read" | "write" | "trends" | "review";
    date?: string | undefined;
    entry?: {
        wins?: string[] | undefined;
        blockers?: string[] | undefined;
        mood_score?: number | undefined;
        mood_text?: string | undefined;
        energy_score?: number | undefined;
        energy_text?: string | undefined;
        remember_tomorrow?: string | undefined;
        weekly_review_flag?: boolean | undefined;
    } | undefined;
}, {
    action: "read" | "write" | "trends" | "review";
    date?: string | undefined;
    entry?: {
        wins?: string[] | undefined;
        blockers?: string[] | undefined;
        mood_score?: number | undefined;
        mood_text?: string | undefined;
        energy_score?: number | undefined;
        energy_text?: string | undefined;
        remember_tomorrow?: string | undefined;
        weekly_review_flag?: boolean | undefined;
    } | undefined;
}>;
export declare const JournalResultSchema: z.ZodObject<{
    action: z.ZodString;
    entry: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    trends: z.ZodOptional<z.ZodObject<{
        avg_mood: z.ZodOptional<z.ZodNumber>;
        avg_energy: z.ZodOptional<z.ZodNumber>;
        period_days: z.ZodOptional<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        avg_mood?: number | undefined;
        avg_energy?: number | undefined;
        period_days?: number | undefined;
    }, {
        avg_mood?: number | undefined;
        avg_energy?: number | undefined;
        period_days?: number | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    action: string;
    entry?: Record<string, unknown> | undefined;
    trends?: {
        avg_mood?: number | undefined;
        avg_energy?: number | undefined;
        period_days?: number | undefined;
    } | undefined;
}, {
    action: string;
    entry?: Record<string, unknown> | undefined;
    trends?: {
        avg_mood?: number | undefined;
        avg_energy?: number | undefined;
        period_days?: number | undefined;
    } | undefined;
}>;
export declare const ProduceArgsSchema: z.ZodObject<{
    kind: z.ZodEnum<["blog-post", "image", "video", "audio", "text"]>;
    prompt: z.ZodString;
    output_path: z.ZodOptional<z.ZodString>;
    options: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    kind: "text" | "image" | "audio" | "video" | "blog-post";
    prompt: string;
    options?: Record<string, unknown> | undefined;
    output_path?: string | undefined;
}, {
    kind: "text" | "image" | "audio" | "video" | "blog-post";
    prompt: string;
    options?: Record<string, unknown> | undefined;
    output_path?: string | undefined;
}>;
export declare const ProduceResultSchema: z.ZodObject<{
    kind: z.ZodString;
    output_path: z.ZodString;
    metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
}, "strip", z.ZodTypeAny, {
    kind: string;
    output_path: string;
    metadata?: Record<string, unknown> | undefined;
}, {
    kind: string;
    output_path: string;
    metadata?: Record<string, unknown> | undefined;
}>;
export declare const DispatchArgsSchema: z.ZodObject<{
    action: z.ZodString;
    params: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    confirm: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    params: Record<string, unknown>;
    action: string;
    confirm: boolean;
}, {
    action: string;
    params?: Record<string, unknown> | undefined;
    confirm?: boolean | undefined;
}>;
export declare const DispatchResultSchema: z.ZodObject<{
    action: z.ZodString;
    success: z.ZodBoolean;
    output: z.ZodOptional<z.ZodString>;
    url: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    success: boolean;
    action: string;
    url?: string | undefined;
    output?: string | undefined;
}, {
    success: boolean;
    action: string;
    url?: string | undefined;
    output?: string | undefined;
}>;
export declare const NotifyArgsSchema: z.ZodObject<{
    message: z.ZodString;
    severity: z.ZodDefault<z.ZodEnum<["critical", "high", "medium", "low", "info"]>>;
    channel: z.ZodOptional<z.ZodEnum<["inline", "digest", "telegram"]>>;
}, "strip", z.ZodTypeAny, {
    message: string;
    severity: "critical" | "high" | "medium" | "low" | "info";
    channel?: "telegram" | "inline" | "digest" | undefined;
}, {
    message: string;
    channel?: "telegram" | "inline" | "digest" | undefined;
    severity?: "critical" | "high" | "medium" | "low" | "info" | undefined;
}>;
export declare const NotifyResultSchema: z.ZodObject<{
    delivered: z.ZodBoolean;
    channel: z.ZodString;
}, "strip", z.ZodTypeAny, {
    channel: string;
    delivered: boolean;
}, {
    channel: string;
    delivered: boolean;
}>;
export declare const VERB_NAMES: readonly ["recall", "research", "ingest", "monitor", "journal", "produce", "dispatch", "notify"];
export type VerbName = (typeof VERB_NAMES)[number];
export declare const VERB_SCHEMAS: {
    readonly recall: {
        readonly args: z.ZodObject<{
            query: z.ZodString;
            layers: z.ZodOptional<z.ZodArray<z.ZodEnum<["decisions", "threads", "persona", "semantic", "raw"]>, "many">>;
            project: z.ZodOptional<z.ZodString>;
            since: z.ZodOptional<z.ZodString>;
            limit: z.ZodOptional<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            query: string;
            project?: string | undefined;
            limit?: number | undefined;
            layers?: ("persona" | "decisions" | "threads" | "semantic" | "raw")[] | undefined;
            since?: string | undefined;
        }, {
            query: string;
            project?: string | undefined;
            limit?: number | undefined;
            layers?: ("persona" | "decisions" | "threads" | "semantic" | "raw")[] | undefined;
            since?: string | undefined;
        }>;
        readonly result: z.ZodObject<{
            matches: z.ZodArray<z.ZodObject<{
                layer: z.ZodString;
                content: z.ZodString;
                confidence: z.ZodNumber;
                timestamp: z.ZodString;
                source: z.ZodOptional<z.ZodString>;
            }, "strip", z.ZodTypeAny, {
                timestamp: string;
                content: string;
                confidence: number;
                layer: string;
                source?: string | undefined;
            }, {
                timestamp: string;
                content: string;
                confidence: number;
                layer: string;
                source?: string | undefined;
            }>, "many">;
        }, "strip", z.ZodTypeAny, {
            matches: {
                timestamp: string;
                content: string;
                confidence: number;
                layer: string;
                source?: string | undefined;
            }[];
        }, {
            matches: {
                timestamp: string;
                content: string;
                confidence: number;
                layer: string;
                source?: string | undefined;
            }[];
        }>;
    };
    readonly research: {
        readonly args: z.ZodObject<{
            topic: z.ZodString;
            depth: z.ZodDefault<z.ZodEnum<["quick", "standard", "deep"]>>;
            max_sources: z.ZodDefault<z.ZodNumber>;
        }, "strip", z.ZodTypeAny, {
            topic: string;
            depth: "deep" | "quick" | "standard";
            max_sources: number;
        }, {
            topic: string;
            depth?: "deep" | "quick" | "standard" | undefined;
            max_sources?: number | undefined;
        }>;
        readonly result: z.ZodObject<{
            synthesis: z.ZodString;
            citations: z.ZodArray<z.ZodObject<{
                index: z.ZodNumber;
                url: z.ZodString;
                title: z.ZodString;
                accessed: z.ZodString;
            }, "strip", z.ZodTypeAny, {
                title: string;
                url: string;
                index: number;
                accessed: string;
            }, {
                title: string;
                url: string;
                index: number;
                accessed: string;
            }>, "many">;
            query_plan: z.ZodArray<z.ZodString, "many">;
        }, "strip", z.ZodTypeAny, {
            synthesis: string;
            citations: {
                title: string;
                url: string;
                index: number;
                accessed: string;
            }[];
            query_plan: string[];
        }, {
            synthesis: string;
            citations: {
                title: string;
                url: string;
                index: number;
                accessed: string;
            }[];
            query_plan: string[];
        }>;
    };
    readonly ingest: {
        readonly args: z.ZodObject<{
            source: z.ZodString;
            source_type: z.ZodOptional<z.ZodEnum<["file", "url", "audio", "video", "image"]>>;
            interactive: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            source: string;
            interactive: boolean;
            source_type?: "url" | "image" | "file" | "audio" | "video" | undefined;
        }, {
            source: string;
            source_type?: "url" | "image" | "file" | "audio" | "video" | undefined;
            interactive?: boolean | undefined;
        }>;
        readonly result: z.ZodObject<{
            content: z.ZodString;
            source_type: z.ZodString;
            metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodString>>;
        }, "strip", z.ZodTypeAny, {
            content: string;
            source_type: string;
            metadata?: Record<string, string> | undefined;
        }, {
            content: string;
            source_type: string;
            metadata?: Record<string, string> | undefined;
        }>;
    };
    readonly monitor: {
        readonly args: z.ZodObject<{
            target: z.ZodEnum<["cves", "packages", "github", "feeds", "cron", "backup"]>;
            scope: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            target: "cron" | "backup" | "cves" | "packages" | "github" | "feeds";
            scope?: string | undefined;
        }, {
            target: "cron" | "backup" | "cves" | "packages" | "github" | "feeds";
            scope?: string | undefined;
        }>;
        readonly result: z.ZodObject<{
            deltas: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                type: z.ZodString;
                summary: z.ZodString;
                severity: z.ZodOptional<z.ZodString>;
                timestamp: z.ZodString;
                details: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            }, "strip", z.ZodTypeAny, {
                id: string;
                timestamp: string;
                type: string;
                summary: string;
                details?: Record<string, unknown> | undefined;
                severity?: string | undefined;
            }, {
                id: string;
                timestamp: string;
                type: string;
                summary: string;
                details?: Record<string, unknown> | undefined;
                severity?: string | undefined;
            }>, "many">;
            last_checked: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            deltas: {
                id: string;
                timestamp: string;
                type: string;
                summary: string;
                details?: Record<string, unknown> | undefined;
                severity?: string | undefined;
            }[];
            last_checked: string;
        }, {
            deltas: {
                id: string;
                timestamp: string;
                type: string;
                summary: string;
                details?: Record<string, unknown> | undefined;
                severity?: string | undefined;
            }[];
            last_checked: string;
        }>;
    };
    readonly journal: {
        readonly args: z.ZodObject<{
            action: z.ZodEnum<["write", "read", "trends", "review"]>;
            date: z.ZodOptional<z.ZodString>;
            entry: z.ZodOptional<z.ZodObject<{
                wins: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
                blockers: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
                mood_score: z.ZodOptional<z.ZodNumber>;
                mood_text: z.ZodOptional<z.ZodString>;
                energy_score: z.ZodOptional<z.ZodNumber>;
                energy_text: z.ZodOptional<z.ZodString>;
                remember_tomorrow: z.ZodOptional<z.ZodString>;
                weekly_review_flag: z.ZodOptional<z.ZodBoolean>;
            }, "strip", z.ZodTypeAny, {
                wins?: string[] | undefined;
                blockers?: string[] | undefined;
                mood_score?: number | undefined;
                mood_text?: string | undefined;
                energy_score?: number | undefined;
                energy_text?: string | undefined;
                remember_tomorrow?: string | undefined;
                weekly_review_flag?: boolean | undefined;
            }, {
                wins?: string[] | undefined;
                blockers?: string[] | undefined;
                mood_score?: number | undefined;
                mood_text?: string | undefined;
                energy_score?: number | undefined;
                energy_text?: string | undefined;
                remember_tomorrow?: string | undefined;
                weekly_review_flag?: boolean | undefined;
            }>>;
        }, "strip", z.ZodTypeAny, {
            action: "read" | "write" | "trends" | "review";
            date?: string | undefined;
            entry?: {
                wins?: string[] | undefined;
                blockers?: string[] | undefined;
                mood_score?: number | undefined;
                mood_text?: string | undefined;
                energy_score?: number | undefined;
                energy_text?: string | undefined;
                remember_tomorrow?: string | undefined;
                weekly_review_flag?: boolean | undefined;
            } | undefined;
        }, {
            action: "read" | "write" | "trends" | "review";
            date?: string | undefined;
            entry?: {
                wins?: string[] | undefined;
                blockers?: string[] | undefined;
                mood_score?: number | undefined;
                mood_text?: string | undefined;
                energy_score?: number | undefined;
                energy_text?: string | undefined;
                remember_tomorrow?: string | undefined;
                weekly_review_flag?: boolean | undefined;
            } | undefined;
        }>;
        readonly result: z.ZodObject<{
            action: z.ZodString;
            entry: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            trends: z.ZodOptional<z.ZodObject<{
                avg_mood: z.ZodOptional<z.ZodNumber>;
                avg_energy: z.ZodOptional<z.ZodNumber>;
                period_days: z.ZodOptional<z.ZodNumber>;
            }, "strip", z.ZodTypeAny, {
                avg_mood?: number | undefined;
                avg_energy?: number | undefined;
                period_days?: number | undefined;
            }, {
                avg_mood?: number | undefined;
                avg_energy?: number | undefined;
                period_days?: number | undefined;
            }>>;
        }, "strip", z.ZodTypeAny, {
            action: string;
            entry?: Record<string, unknown> | undefined;
            trends?: {
                avg_mood?: number | undefined;
                avg_energy?: number | undefined;
                period_days?: number | undefined;
            } | undefined;
        }, {
            action: string;
            entry?: Record<string, unknown> | undefined;
            trends?: {
                avg_mood?: number | undefined;
                avg_energy?: number | undefined;
                period_days?: number | undefined;
            } | undefined;
        }>;
    };
    readonly produce: {
        readonly args: z.ZodObject<{
            kind: z.ZodEnum<["blog-post", "image", "video", "audio", "text"]>;
            prompt: z.ZodString;
            output_path: z.ZodOptional<z.ZodString>;
            options: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        }, "strip", z.ZodTypeAny, {
            kind: "text" | "image" | "audio" | "video" | "blog-post";
            prompt: string;
            options?: Record<string, unknown> | undefined;
            output_path?: string | undefined;
        }, {
            kind: "text" | "image" | "audio" | "video" | "blog-post";
            prompt: string;
            options?: Record<string, unknown> | undefined;
            output_path?: string | undefined;
        }>;
        readonly result: z.ZodObject<{
            kind: z.ZodString;
            output_path: z.ZodString;
            metadata: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
        }, "strip", z.ZodTypeAny, {
            kind: string;
            output_path: string;
            metadata?: Record<string, unknown> | undefined;
        }, {
            kind: string;
            output_path: string;
            metadata?: Record<string, unknown> | undefined;
        }>;
    };
    readonly dispatch: {
        readonly args: z.ZodObject<{
            action: z.ZodString;
            params: z.ZodDefault<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
            confirm: z.ZodDefault<z.ZodBoolean>;
        }, "strip", z.ZodTypeAny, {
            params: Record<string, unknown>;
            action: string;
            confirm: boolean;
        }, {
            action: string;
            params?: Record<string, unknown> | undefined;
            confirm?: boolean | undefined;
        }>;
        readonly result: z.ZodObject<{
            action: z.ZodString;
            success: z.ZodBoolean;
            output: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            success: boolean;
            action: string;
            url?: string | undefined;
            output?: string | undefined;
        }, {
            success: boolean;
            action: string;
            url?: string | undefined;
            output?: string | undefined;
        }>;
    };
    readonly notify: {
        readonly args: z.ZodObject<{
            message: z.ZodString;
            severity: z.ZodDefault<z.ZodEnum<["critical", "high", "medium", "low", "info"]>>;
            channel: z.ZodOptional<z.ZodEnum<["inline", "digest", "telegram"]>>;
        }, "strip", z.ZodTypeAny, {
            message: string;
            severity: "critical" | "high" | "medium" | "low" | "info";
            channel?: "telegram" | "inline" | "digest" | undefined;
        }, {
            message: string;
            channel?: "telegram" | "inline" | "digest" | undefined;
            severity?: "critical" | "high" | "medium" | "low" | "info" | undefined;
        }>;
        readonly result: z.ZodObject<{
            delivered: z.ZodBoolean;
            channel: z.ZodString;
        }, "strip", z.ZodTypeAny, {
            channel: string;
            delivered: boolean;
        }, {
            channel: string;
            delivered: boolean;
        }>;
    };
};
/** Read-side verbs (no persistent side effects) */
export declare const READ_VERBS: VerbName[];
/** Write-side verbs (have persistent side effects) */
export declare const WRITE_VERBS: VerbName[];
/** The one verb that uses LLM routing instead of deterministic */
export declare const LLM_ROUTED_VERB: VerbName;
//# sourceMappingURL=verbs.d.ts.map