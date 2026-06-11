/**
 * Load the personality text for a council agent.
 *
 * Priority:
 * 1. ~/.mypensieve/persona/{agentName}.md (if exists and not template)
 * 2. Hardcoded default from DEFAULT_PERSONALITIES
 * 3. Empty string (unknown agent)
 */
export declare function loadCouncilPersonality(agentName: string): string;
/**
 * Clear the personality cache. Useful for testing or after persona edits.
 */
export declare function clearPersonalityCache(): void;
//# sourceMappingURL=personality-loader.d.ts.map