import crypto from "node:crypto";
import path from "node:path";
import { appendJsonl, readJsonlSync } from "../../utils/jsonl.js";
/**
 * L3 Persona layer.
 * Tracks deltas (changes to operator/LLM persona) from session extraction.
 * Deltas accumulate until the nightly synthesizer applies them.
 */
export class PersonaLayer {
    jsonlPath;
    index;
    constructor(projectDir, index) {
        this.jsonlPath = path.join(projectDir, "persona-deltas.jsonl");
        this.index = index;
    }
    addDelta(opts) {
        const delta = {
            id: `pd-${crypto.randomUUID()}`,
            timestamp: new Date().toISOString(),
            session_id: opts.sessionId,
            field: opts.field,
            delta_type: opts.deltaType,
            content: opts.content,
            confidence: opts.confidence,
            applied: false,
        };
        appendJsonl(this.jsonlPath, delta);
        this.index.indexPersonaDelta(delta);
        return delta;
    }
    /**
     * Get pending (unapplied) deltas, capped at limit.
     * MVP caps at 3 per day to avoid noise.
     */
    getPending(limit = 3) {
        return this.index.queryPendingDeltas(limit);
    }
    /**
     * Mark a delta as applied (after synthesizer merges it into persona file).
     */
    markApplied(id) {
        this.index.markDeltaApplied(id);
    }
    readAll() {
        return readJsonlSync(this.jsonlPath);
    }
    rebuildIndex() {
        const deltas = this.readAll();
        for (const d of deltas) {
            this.index.indexPersonaDelta(d);
        }
        return deltas.length;
    }
}
//# sourceMappingURL=persona.js.map