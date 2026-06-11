/**
 * Researcher skill.
 * Plan-search-read-synthesize loop.
 *
 * In full implementation, this uses:
 * - duckduckgo-search MCP for web search
 * - @mozilla/readability + jsdom for content extraction
 * - pi-ai.complete(tier_hint: cheap) for query planning and synthesis
 *
 * MVP implementation provides the framework + mock search.
 * Real search integration comes when the DuckDuckGo MCP is connected.
 */
export const researcherHandler = async (args, _ctx) => {
    const topic = args.topic;
    if (!topic) {
        return { success: false, data: null, error: "Missing required arg: topic" };
    }
    const depth = args.depth ?? "standard";
    const maxSources = args.max_sources ?? 5;
    // Step 1: Query planning
    const queryPlan = planQueries(topic, depth);
    // Step 2: Search (stubbed - will use DuckDuckGo MCP when connected)
    const searchResults = await executeSearches(queryPlan, maxSources);
    // Step 3: Synthesize
    const synthesis = synthesize(topic, searchResults);
    return {
        success: true,
        data: {
            synthesis: synthesis.text,
            citations: synthesis.citations,
            query_plan: queryPlan,
            sources_found: searchResults.length,
            depth,
        },
    };
};
function planQueries(topic, depth) {
    const base = [topic];
    if (depth === "standard" || depth === "deep") {
        base.push(`${topic} best practices`);
        base.push(`${topic} common issues`);
    }
    if (depth === "deep") {
        base.push(`${topic} alternatives comparison`);
        base.push(`${topic} latest research 2026`);
    }
    return base;
}
async function executeSearches(queries, maxSources) {
    // Stub: In real implementation, each query goes to DuckDuckGo MCP
    // and results are deduplicated across queries.
    // For now, return a placeholder indicating MCP connection needed.
    return queries.slice(0, maxSources).map((q, i) => ({
        url: `https://search.example.com/result/${i}`,
        title: `Search result for: ${q}`,
        snippet: `[MCP not connected] This is a placeholder for search results about "${q}". Connect the duckduckgo-search MCP to enable real web search.`,
        accessed: new Date().toISOString(),
    }));
}
function synthesize(topic, results) {
    if (results.length === 0) {
        return {
            text: `No search results found for "${topic}". Connect the duckduckgo-search MCP to enable web research.`,
            citations: [],
        };
    }
    const citationList = results.map((r, i) => ({
        index: i + 1,
        url: r.url,
        title: r.title,
        accessed: r.accessed,
    }));
    const snippets = results.map((r, i) => `[${i + 1}] ${r.snippet}`).join("\n\n");
    const text = `Research on "${topic}":\n\n${snippets}\n\nNote: Connect DuckDuckGo MCP for real search results.`;
    return { text, citations: citationList };
}
//# sourceMappingURL=researcher.js.map