import type { RoutingTable } from "./routing-schema.js";
import { type VerbName } from "./verbs.js";
export interface DispatchContext {
    channelType: "cli" | "telegram";
    project: string;
}
export interface DispatchResult {
    verb: VerbName;
    target: string;
    targetType: "skill" | "mcp" | "extension";
    ruleName: string;
    result: unknown;
}
/**
 * Skill/MCP executor function type.
 * The gateway doesn't know how to execute skills/MCPs directly -
 * it delegates to an executor provided by the host process.
 *
 * Phase 5 will provide real executors. For now, this is the contract.
 */
export type SkillExecutor = (target: string, targetType: "skill" | "mcp" | "extension", args: Record<string, unknown>) => Promise<unknown>;
/**
 * Operator confirmation request payload. Provided to confirm providers
 * (CLI prompt, Telegram inline keyboard, daemon auto-policy) when a
 * confirmation-required verb is about to execute.
 */
export interface ConfirmRequest {
    verb: VerbName;
    args: Record<string, unknown>;
    target: string;
    channelType: "cli" | "telegram";
    project: string;
}
export interface ConfirmResponse {
    approved: boolean;
    reason?: string;
}
/**
 * Confirmation provider contract. Returns an approval decision for a
 * destructive verb call. If no provider is installed on the dispatcher,
 * confirmation is skipped (preserves pre-v0.3.0 behavior).
 *
 * Verbs requiring confirmation today: `dispatch` (see CONFIRM_REQUIRED_VERBS).
 */
export type ConfirmProvider = (req: ConfirmRequest) => Promise<ConfirmResponse>;
/**
 * Verbs that require operator confirmation before execution when a
 * confirmProvider is installed. `dispatch` is the only destructive verb
 * today (external state: git, PRs, deployments). `produce` and `journal`
 * are local-only and not gated.
 */
export declare const CONFIRM_REQUIRED_VERBS: VerbName[];
/**
 * The gateway dispatcher.
 * Receives a verb call, validates args, resolves routing, dispatches to executor, logs audit.
 */
export declare class GatewayDispatcher {
    private routingTables;
    private executor;
    private confirmProvider?;
    constructor(routingTables: Map<VerbName, RoutingTable>, executor: SkillExecutor, confirmProvider?: ConfirmProvider);
    /** Install or replace the confirm provider at runtime (used by channel wiring). */
    setConfirmProvider(provider: ConfirmProvider | undefined): void;
    /**
     * Dispatch a verb call.
     *
     * 1. Validate args against verb schema
     * 2. Resolve route from routing table
     * 3. Execute via executor
     * 4. Log audit entry
     * 5. Validate result against verb result schema
     */
    dispatch(verb: VerbName, rawArgs: Record<string, unknown>, ctx: DispatchContext): Promise<DispatchResult>;
    /** Update a routing table at runtime (for custom skill registration) */
    updateRoutingTable(verb: VerbName, table: RoutingTable): void;
    /** Get a routing table (for inspection/testing) */
    getRoutingTable(verb: VerbName): RoutingTable | undefined;
}
export declare class GatewayDispatchError extends Error {
    readonly verb: string;
    readonly cause?: unknown | undefined;
    constructor(verb: string, message: string, cause?: unknown | undefined);
}
//# sourceMappingURL=dispatcher.d.ts.map