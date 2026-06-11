import type { ErrorRecord, Severity } from "./types.js";
/**
 * Capture an error into the structured error log.
 * Returns { surfaced } indicating whether this error was surfaced to the operator
 * (vs suppressed by dedup).
 */
export declare function captureError(opts: {
    severity: Severity;
    errorType: string;
    errorSrc: string;
    message: string;
    stack?: string;
    context?: Record<string, unknown>;
}): {
    surfaced: boolean;
    record: ErrorRecord;
};
/**
 * Mark an error as resolved.
 */
export declare function resolveError(errorId: string, resolvedBy: "auto_retry" | "circuit_breaker" | "operator" | "recovery_command"): void;
/**
 * Redact potential secrets from error messages.
 * Catches common patterns: API keys, tokens, passwords, URLs with creds, bot tokens.
 */
export declare function redactSecrets(text: string): string;
//# sourceMappingURL=capture.d.ts.map