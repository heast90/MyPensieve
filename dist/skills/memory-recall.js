/**
 * Memory-recall skill.
 * Thin wrapper around MemoryQuery that backs the `recall` verb.
 */
export const memoryRecallHandler = async (args, ctx) => {
    const query = args.query;
    if (!query) {
        return { success: false, data: null, error: "Missing required arg: query" };
    }
    const layers = args.layers;
    const project = args.project;
    const since = args.since;
    const limit = args.limit;
    const matches = ctx.project.memoryQuery.recall({
        query,
        layers,
        project,
        since,
        limit,
    });
    return {
        success: true,
        data: {
            matches,
            query,
            total: matches.length,
        },
    };
};
//# sourceMappingURL=memory-recall.js.map