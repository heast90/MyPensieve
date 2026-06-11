import type { Config } from "../config/schema.js";
import type { ProjectState } from "../projects/loader.js";
/**
 * Result from a skill execution.
 */
export interface SkillResult {
    success: boolean;
    data: unknown;
    error?: string;
}
/**
 * A skill implementation function.
 */
export type SkillHandler = (args: Record<string, unknown>, ctx: SkillContext) => Promise<SkillResult>;
/**
 * Context available to all skills during execution.
 */
export interface SkillContext {
    project: ProjectState;
    config: Config;
    channelType: "cli" | "telegram";
    sessionId: string;
}
/**
 * Registry of skill implementations.
 * Maps skill names to handler functions.
 */
export declare class SkillRegistry {
    private handlers;
    register(name: string, handler: SkillHandler): void;
    has(name: string): boolean;
    get(name: string): SkillHandler | undefined;
    list(): string[];
    /**
     * Execute a skill by name.
     */
    execute(name: string, args: Record<string, unknown>, ctx: SkillContext): Promise<SkillResult>;
}
/**
 * Create a unified executor function for the gateway dispatcher.
 * Routes skill calls to the registry, MCP calls to a stub (Phase 5+).
 */
export declare function createUnifiedExecutor(registry: SkillRegistry, ctx: SkillContext): (target: string, targetType: string, args: Record<string, unknown>) => Promise<unknown>;
//# sourceMappingURL=executor.d.ts.map