export declare const SEVERITY_LEVELS: readonly ["critical", "high", "medium", "low", "info"];
export type Severity = (typeof SEVERITY_LEVELS)[number];
export interface ErrorRecord {
    id: string;
    timestamp: string;
    severity: Severity;
    error_type: string;
    error_src: string;
    message: string;
    stack?: string;
    context: Record<string, unknown>;
    resolved: boolean;
    resolved_at?: string;
    resolved_by?: "auto_retry" | "circuit_breaker" | "operator" | "recovery_command";
    retry_count: number;
}
export interface CircuitBreakerState {
    name: string;
    status: "closed" | "open" | "half-open";
    failure_count: number;
    last_failure: string;
    opened_at?: string;
    cooldown_ms: number;
    half_open_at?: string;
}
export interface RetryPolicy {
    error_type: string;
    max_retries: number;
    backoff_base_ms: number;
    backoff_max_ms: number;
}
export declare const DEFAULT_RETRY_POLICIES: RetryPolicy[];
//# sourceMappingURL=types.d.ts.map