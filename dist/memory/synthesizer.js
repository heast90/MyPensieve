/** Normalize decision content for equality comparison. Lowercase, collapse whitespace, trim punctuation. */
export function normalizeDecisionContent(content) {
    return content
        .toLowerCase()
        .replace(/\s+/g, " ")
        .replace(/[.!?;:]+$/, "")
        .trim();
}
/**
 * De-duplicate decisions by normalized content. Keeps the most recent entry
 * in each duplicate group, merging tags across the group. Stable order.
 */
export function synthesizeDecisions(decisions) {
    const groups = new Map();
    for (const d of decisions) {
        const key = normalizeDecisionContent(d.content);
        if (!key)
            continue;
        const bucket = groups.get(key);
        if (bucket)
            bucket.push(d);
        else
            groups.set(key, [d]);
    }
    const canonical = [];
    const duplicates = [];
    for (const [, bucket] of groups) {
        // Sort newest-first by timestamp
        bucket.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
        const keeper = bucket[0];
        if (!keeper)
            continue;
        const mergedTags = Array.from(new Set(bucket.flatMap((b) => b.tags)));
        const canonicalEntry = { ...keeper, tags: mergedTags };
        canonical.push(canonicalEntry);
        if (bucket.length > 1) {
            duplicates.push({
                keeper_id: keeper.id,
                duplicate_ids: bucket.slice(1).map((b) => b.id),
                merged_tags: mergedTags,
            });
        }
    }
    // Stable output order: sort canonical by timestamp descending
    canonical.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
    return { canonical, duplicates };
}
/**
 * Consolidate pending persona deltas into a per-field map. Only deltas with
 * `applied === false` are synthesized. The caller is responsible for marking
 * the returned `applied_ids` as applied in the index.
 */
export function synthesizePersonaDeltas(deltas) {
    const pending = deltas.filter((d) => !d.applied);
    pending.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
    const byField = {};
    const appliedIds = [];
    for (const d of pending) {
        const bucket = byField[d.field] ?? [];
        bucket.push(d.content);
        byField[d.field] = bucket;
        appliedIds.push(d.id);
    }
    return { by_field: byField, applied_ids: appliedIds };
}
//# sourceMappingURL=synthesizer.js.map