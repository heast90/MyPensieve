/**
 * Per-peer rate limiter for Telegram messages.
 * Sliding window: tracks message timestamps and rejects if count exceeds limit.
 */
const DEFAULT_CONFIG = {
    maxMessages: 10,
    windowMs: 60_000,
};
export class PeerRateLimiter {
    windows = new Map();
    config;
    constructor(config) {
        this.config = { ...DEFAULT_CONFIG, ...config };
    }
    /**
     * Check if a peer is allowed to send a message.
     * Returns true if allowed, false if rate-limited.
     */
    check(peerId) {
        const now = Date.now();
        const cutoff = now - this.config.windowMs;
        let timestamps = this.windows.get(peerId);
        if (!timestamps) {
            timestamps = [];
            this.windows.set(peerId, timestamps);
        }
        // Evict expired entries
        const valid = timestamps.filter((t) => t > cutoff);
        this.windows.set(peerId, valid);
        if (valid.length >= this.config.maxMessages) {
            return false;
        }
        valid.push(now);
        return true;
    }
    /** Clear all tracked state (for shutdown). */
    clear() {
        this.windows.clear();
    }
}
//# sourceMappingURL=rate-limiter.js.map