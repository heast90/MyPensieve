/**
 * Memory extraction Phase 3 - synthesizer.
 *
 * Runs after the primary extractor to consolidate its output:
 *   - De-duplicates decisions whose normalized content is identical
 *   - Groups persona deltas by field into a compact per-field summary
 *
 * Pure functions here. The caller wires I/O (CLI, extractor echo, etc.).
 */
import type { Decision, PersonaDelta } from "./types.js";
export interface DuplicateGroup {
    keeper_id: string;
    duplicate_ids: string[];
    merged_tags: string[];
}
export interface DecisionSynthesisResult {
    /** Canonical decision set, one entry per unique normalized content. */
    canonical: Decision[];
    /** Duplicate clusters (for audit / display). */
    duplicates: DuplicateGroup[];
}
/** Normalize decision content for equality comparison. Lowercase, collapse whitespace, trim punctuation. */
export declare function normalizeDecisionContent(content: string): string;
/**
 * De-duplicate decisions by normalized content. Keeps the most recent entry
 * in each duplicate group, merging tags across the group. Stable order.
 */
export declare function synthesizeDecisions(decisions: Decision[]): DecisionSynthesisResult;
export interface PersonaSynthesisResult {
    /**
     * Aggregated per-field summary. Each entry contains the concatenated content
     * of all unapplied deltas in that field, ordered newest-first.
     */
    by_field: Record<string, string[]>;
    /** Delta IDs that were consumed - callers should mark these applied. */
    applied_ids: string[];
}
/**
 * Consolidate pending persona deltas into a per-field map. Only deltas with
 * `applied === false` are synthesized. The caller is responsible for marking
 * the returned `applied_ids` as applied in the index.
 */
export declare function synthesizePersonaDeltas(deltas: PersonaDelta[]): PersonaSynthesisResult;
//# sourceMappingURL=synthesizer.d.ts.map