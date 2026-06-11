import type { ExtractorCheckpoint } from "./types.js";
/**
 * Manage the extractor checkpoint for idempotent session processing.
 * Checkpoint tracks the last successfully processed session ID.
 */
export declare class CheckpointManager {
    private checkpointPath;
    constructor(checkpointPath: string);
    /**
     * Read the current checkpoint. Returns null if no checkpoint exists.
     */
    read(): ExtractorCheckpoint | null;
    /**
     * Write a checkpoint after successful processing.
     * Atomic write (temp + rename).
     */
    write(checkpoint: ExtractorCheckpoint): void;
    /**
     * Reset the checkpoint (for recovery: reprocess all sessions).
     */
    reset(): void;
    /**
     * Check if a session has already been processed.
     */
    isProcessed(sessionId: string): boolean;
}
//# sourceMappingURL=checkpoint.d.ts.map