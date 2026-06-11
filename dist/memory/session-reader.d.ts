/**
 * Hard cap on JSONL file size we'll load into memory. Guards against runaway
 * / malicious session files forcing an OOM. A 50MB chat transcript is already
 * well past anything the extractor LLM can handle; skip and log instead.
 */
export declare const MAX_SESSION_JSONL_BYTES: number;
/**
 * A normalized session, suitable for feeding to the extractor LLM.
 * Tool calls and results are summarized; raw payloads are dropped.
 */
export interface NormalizedSession {
    /** Session ID from the JSONL header */
    sessionId: string;
    /** ISO start timestamp */
    startedAt: string;
    /** Working directory the session was launched from */
    cwd: string;
    /** Absolute path to the source JSONL file (for debugging / dedup) */
    sourcePath: string;
    /** Compact transcript ready to embed in an extraction prompt */
    transcript: string;
    /** Number of message events kept (text + tool summaries) */
    messageCount: number;
}
/**
 * List Pi session JSONL files newer than `sinceTimestamp` (exclusive).
 * Sessions are returned sorted by ascending start timestamp so checkpoints advance monotonically.
 *
 * @param sinceTimestamp - Only return sessions whose JSONL header timestamp is strictly greater.
 * @param sessionsDir - Override Pi sessions directory (test injection).
 */
export declare function listSessionFiles(sinceTimestamp?: string, sessionsDir?: string): string[];
/**
 * Read a Pi session JSONL and produce a normalized session object.
 * Returns null if the file is unreadable or has no session header.
 */
export declare function normalizeSession(filePath: string): NormalizedSession | null;
//# sourceMappingURL=session-reader.d.ts.map