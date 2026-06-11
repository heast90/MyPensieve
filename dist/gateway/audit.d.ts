import type { VerbName } from "./verbs.js";
export interface AuditEntry {
    timestamp: string;
    verb: VerbName;
    target: string;
    target_type: "skill" | "mcp" | "extension";
    rule_name: string;
    channel: string;
    project: string;
    success: boolean;
    duration_ms: number;
    error?: string;
}
/**
 * Log a verb invocation to the audit log.
 * Audit log lives at ~/.mypensieve/logs/audit/<date>.jsonl
 */
export declare function logAudit(entry: AuditEntry): void;
/**
 * Create an audit entry with timing.
 * Usage:
 *   const audit = startAudit("recall", "memory-recall", "skill", "default", "cli", "myproject");
 *   try { ... audit.succeed(); } catch (e) { audit.fail(e); }
 */
export declare function startAudit(verb: VerbName, target: string, targetType: "skill" | "mcp" | "extension", ruleName: string, channel: string, project: string): {
    succeed: () => void;
    fail: (error: unknown) => void;
};
//# sourceMappingURL=audit.d.ts.map