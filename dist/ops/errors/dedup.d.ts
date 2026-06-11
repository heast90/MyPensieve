import type { ErrorRecord } from "./types.js";
/**
 * Error notification deduplicator.
 * Deduplicates by (error_type, error_src) within a 1-hour window.
 * All occurrences are logged, but only the first surfaces to the operator.
 */
export declare class ErrorDedup {
    private windows;
    private key;
    /**
     * Record an error and decide whether to surface it.
     * Returns { shouldSurface, count } where:
     * - shouldSurface=true for the first occurrence in a window
     * - count is the total occurrences in the current window
     */
    record(record: ErrorRecord): {
        shouldSurface: boolean;
        count: number;
    };
    /**
     * Get a summary of suppressed errors for surfacing in digests.
     * Returns entries that had more than 1 occurrence in their window.
     */
    getSuppressedSummaries(): Array<{
        error_type: string;
        error_src: string;
        count: number;
        first_seen: string;
        last_message: string;
    }>;
    /**
     * Clear expired windows.
     * Call periodically to prevent memory growth.
     */
    prune(): number;
    /** Reset all windows (for testing) */
    clear(): void;
}
//# sourceMappingURL=dedup.d.ts.map