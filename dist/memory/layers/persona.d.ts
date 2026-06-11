import type { MemoryIndex } from "../sqlite-index.js";
import type { PersonaDelta } from "../types.js";
/**
 * L3 Persona layer.
 * Tracks deltas (changes to operator/LLM persona) from session extraction.
 * Deltas accumulate until the nightly synthesizer applies them.
 */
export declare class PersonaLayer {
    private jsonlPath;
    private index;
    constructor(projectDir: string, index: MemoryIndex);
    addDelta(opts: {
        sessionId: string;
        field: string;
        deltaType: "add" | "update" | "contradict";
        content: string;
        confidence: number;
    }): PersonaDelta;
    /**
     * Get pending (unapplied) deltas, capped at limit.
     * MVP caps at 3 per day to avoid noise.
     */
    getPending(limit?: number): PersonaDelta[];
    /**
     * Mark a delta as applied (after synthesizer merges it into persona file).
     */
    markApplied(id: string): void;
    readAll(): PersonaDelta[];
    rebuildIndex(): number;
}
//# sourceMappingURL=persona.d.ts.map