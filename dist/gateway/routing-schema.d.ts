import { z } from "zod";
/**
 * Schema for a single routing rule in a verb's YAML routing table.
 * Each rule maps a condition to a target skill or MCP.
 */
export declare const RoutingRuleSchema: z.ZodObject<{
    /** Human-readable name for this route */
    name: z.ZodString;
    /** The underlying skill or MCP to dispatch to */
    target: z.ZodString;
    /** Whether the target is a skill or MCP */
    target_type: z.ZodEnum<["skill", "mcp", "extension"]>;
    /** Optional condition - when to use this route (matched against verb args) */
    match: z.ZodOptional<z.ZodObject<{
        /** Match on a specific arg field value */
        field: z.ZodOptional<z.ZodString>;
        value: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodString, "many">]>>;
        /** Match on arg field presence */
        has_field: z.ZodOptional<z.ZodString>;
    }, "strip", z.ZodTypeAny, {
        field?: string | undefined;
        value?: string | string[] | undefined;
        has_field?: string | undefined;
    }, {
        field?: string | undefined;
        value?: string | string[] | undefined;
        has_field?: string | undefined;
    }>>;
    /** Priority - lower number = higher priority. Default 100. */
    priority: z.ZodDefault<z.ZodNumber>;
    /** Whether this route is enabled */
    enabled: z.ZodDefault<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    name: string;
    enabled: boolean;
    target: string;
    target_type: "skill" | "mcp" | "extension";
    priority: number;
    match?: {
        field?: string | undefined;
        value?: string | string[] | undefined;
        has_field?: string | undefined;
    } | undefined;
}, {
    name: string;
    target: string;
    target_type: "skill" | "mcp" | "extension";
    match?: {
        field?: string | undefined;
        value?: string | string[] | undefined;
        has_field?: string | undefined;
    } | undefined;
    enabled?: boolean | undefined;
    priority?: number | undefined;
}>;
export type RoutingRule = z.infer<typeof RoutingRuleSchema>;
/**
 * Schema for a complete verb routing table (one per verb).
 * Lives at ~/.mypensieve/meta-skills/<verb>.yaml
 */
export declare const RoutingTableSchema: z.ZodObject<{
    /** Which verb this table routes */
    verb: z.ZodString;
    /** Default target if no rules match */
    default_target: z.ZodString;
    default_target_type: z.ZodEnum<["skill", "mcp", "extension"]>;
    /** Ordered list of routing rules */
    rules: z.ZodDefault<z.ZodArray<z.ZodObject<{
        /** Human-readable name for this route */
        name: z.ZodString;
        /** The underlying skill or MCP to dispatch to */
        target: z.ZodString;
        /** Whether the target is a skill or MCP */
        target_type: z.ZodEnum<["skill", "mcp", "extension"]>;
        /** Optional condition - when to use this route (matched against verb args) */
        match: z.ZodOptional<z.ZodObject<{
            /** Match on a specific arg field value */
            field: z.ZodOptional<z.ZodString>;
            value: z.ZodOptional<z.ZodUnion<[z.ZodString, z.ZodArray<z.ZodString, "many">]>>;
            /** Match on arg field presence */
            has_field: z.ZodOptional<z.ZodString>;
        }, "strip", z.ZodTypeAny, {
            field?: string | undefined;
            value?: string | string[] | undefined;
            has_field?: string | undefined;
        }, {
            field?: string | undefined;
            value?: string | string[] | undefined;
            has_field?: string | undefined;
        }>>;
        /** Priority - lower number = higher priority. Default 100. */
        priority: z.ZodDefault<z.ZodNumber>;
        /** Whether this route is enabled */
        enabled: z.ZodDefault<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        name: string;
        enabled: boolean;
        target: string;
        target_type: "skill" | "mcp" | "extension";
        priority: number;
        match?: {
            field?: string | undefined;
            value?: string | string[] | undefined;
            has_field?: string | undefined;
        } | undefined;
    }, {
        name: string;
        target: string;
        target_type: "skill" | "mcp" | "extension";
        match?: {
            field?: string | undefined;
            value?: string | string[] | undefined;
            has_field?: string | undefined;
        } | undefined;
        enabled?: boolean | undefined;
        priority?: number | undefined;
    }>, "many">>;
}, "strip", z.ZodTypeAny, {
    verb: string;
    default_target: string;
    default_target_type: "skill" | "mcp" | "extension";
    rules: {
        name: string;
        enabled: boolean;
        target: string;
        target_type: "skill" | "mcp" | "extension";
        priority: number;
        match?: {
            field?: string | undefined;
            value?: string | string[] | undefined;
            has_field?: string | undefined;
        } | undefined;
    }[];
}, {
    verb: string;
    default_target: string;
    default_target_type: "skill" | "mcp" | "extension";
    rules?: {
        name: string;
        target: string;
        target_type: "skill" | "mcp" | "extension";
        match?: {
            field?: string | undefined;
            value?: string | string[] | undefined;
            has_field?: string | undefined;
        } | undefined;
        enabled?: boolean | undefined;
        priority?: number | undefined;
    }[] | undefined;
}>;
export type RoutingTable = z.infer<typeof RoutingTableSchema>;
/**
 * Find the matching route for given verb args.
 * Returns the first matching rule (by priority), or the default target.
 */
export declare function resolveRoute(table: RoutingTable, args: Record<string, unknown>): {
    target: string;
    target_type: "skill" | "mcp" | "extension";
    rule_name: string;
};
//# sourceMappingURL=routing-schema.d.ts.map