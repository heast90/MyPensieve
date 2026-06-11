import type { MemoryIndex } from "../sqlite-index.js";
import type { Decision } from "../types.js";
/**
 * L1 Decisions layer.
 * Append-only JSONL as source of truth, SQLite as derived index.
 */
export declare class DecisionsLayer {
    private jsonlPath;
    private index;
    constructor(projectDir: string, index: MemoryIndex);
    /**
     * Add a decision. Idempotent - if the ID already exists, it's a no-op.
     */
    addDecision(opts: {
        sessionId: string;
        project: string;
        content: string;
        confidence: number;
        source: "manual" | "auto";
        tags?: string[];
        supersedes?: string;
    }): Decision;
    /**
     * Query decisions via SQLite index (fast).
     */
    query(opts: {
        project?: string;
        since?: string;
        minConfidence?: number;
        limit?: number;
    }): Decision[];
    /**
     * Search decisions by text content.
     */
    search(query: string, opts?: {
        project?: string;
        limit?: number;
    }): Decision[];
    /**
     * Read all decisions from JSONL (slow, for sync/rebuild).
     */
    readAll(): Decision[];
    /**
     * Rebuild SQLite index from JSONL source of truth.
     */
    rebuildIndex(): number;
}
//# sourceMappingURL=decisions.d.ts.map