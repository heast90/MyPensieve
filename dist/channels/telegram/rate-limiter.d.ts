/**
 * Per-peer rate limiter for Telegram messages.
 * Sliding window: tracks message timestamps and rejects if count exceeds limit.
 */
export interface RateLimiterConfig {
    /** Max messages per peer within the window. Default: 10 */
    maxMessages: number;
    /** Window size in milliseconds. Default: 60_000 (1 minute) */
    windowMs: number;
}
export declare class PeerRateLimiter {
    private windows;
    private config;
    constructor(config?: Partial<RateLimiterConfig>);
    /**
     * Check if a peer is allowed to send a message.
     * Returns true if allowed, false if rate-limited.
     */
    check(peerId: string): boolean;
    /** Clear all tracked state (for shutdown). */
    clear(): void;
}
//# sourceMappingURL=rate-limiter.d.ts.map