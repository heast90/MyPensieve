import { type RoutingTable } from "./routing-schema.js";
import type { VerbName } from "./verbs.js";
export declare class RoutingLoadError extends Error {
    readonly cause?: unknown | undefined;
    constructor(message: string, cause?: unknown | undefined);
}
/**
 * Default routing tables for each verb.
 * Used when no YAML file exists for a verb.
 * These map verbs to their primary skill/MCP targets.
 */
export declare const DEFAULT_ROUTING_TABLES: Record<VerbName, RoutingTable>;
/**
 * Load a single verb's routing table from YAML, falling back to defaults.
 */
export declare function loadRoutingTable(verb: VerbName, metaSkillsDir?: string): RoutingTable;
/**
 * Load all 8 verb routing tables.
 */
export declare function loadAllRoutingTables(metaSkillsDir?: string): Map<VerbName, RoutingTable>;
//# sourceMappingURL=routing-loader.d.ts.map