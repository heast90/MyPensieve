export const SEVERITY_LEVELS = ["critical", "high", "medium", "low", "info"];
export const DEFAULT_RETRY_POLICIES = [
    { error_type: "network", max_retries: 3, backoff_base_ms: 1000, backoff_max_ms: 30_000 },
    { error_type: "rate_limit", max_retries: 5, backoff_base_ms: 2000, backoff_max_ms: 60_000 },
    { error_type: "oauth", max_retries: 2, backoff_base_ms: 5000, backoff_max_ms: 30_000 },
    { error_type: "mcp_crash", max_retries: 3, backoff_base_ms: 3000, backoff_max_ms: 30_000 },
];
//# sourceMappingURL=types.js.map