import type { SkillHandler } from "./executor.js";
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
export declare const researcherHandler: SkillHandler;
//# sourceMappingURL=researcher.d.ts.map