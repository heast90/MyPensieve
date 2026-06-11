import type { DecisionsLayer } from "./layers/decisions.js";
import type { PersonaLayer } from "./layers/persona.js";
import type { ThreadsLayer } from "./layers/threads.js";
export interface MemoryMatch {
    layer: "decisions" | "threads" | "persona";
    content: string;
    confidence: number;
    timestamp: string;
    source?: string;
    id: string;
}
export interface RecallOptions {
    query: string;
    layers?: Array<"decisions" | "threads" | "persona" | "semantic" | "raw">;
    project?: string;
    since?: string;
    limit?: number;
}
/**
 * Unified memory query API.
 * Searches across L1 (decisions), L2 (threads), L3 (persona) layers.
 * L4 (semantic/embeddings) and L5 (raw sessions) are deferred.
 *
 * Used by the memory-recall skill via the recall verb.
 */
export declare class MemoryQuery {
    private decisions;
    private threads;
    private persona;
    constructor(decisions: DecisionsLayer, threads: ThreadsLayer, persona: PersonaLayer);
    recall(opts: RecallOptions): MemoryMatch[];
}
//# sourceMappingURL=query.d.ts.map