import type { AgentPersona } from "./manager.js";
/**
 * Default agent personas shipped with MyPensieve.
 *
 * Each persona is split into two layers:
 * - **Protocol** (hardcoded here): phase participation, verb access, structured
 *   channel behavior. This is what CouncilManager uses for orchestration.
 *   Editing this breaks deliberation. Stays in TypeScript.
 * - **Personality** (in DEFAULT_PERSONALITIES, overridable via .md files):
 *   tone, strictness, focus, communication style. Operator can edit freely
 *   at ~/.mypensieve/persona/{agent-name}.md without breaking protocol.
 *
 * The systemPrompt in each AgentPersona below is the PROTOCOL layer only.
 * CouncilManager assembles the full prompt as: protocol + personality.
 */
export declare const ORCHESTRATOR: AgentPersona;
export declare const RESEARCHER: AgentPersona;
export declare const CRITIC: AgentPersona;
export declare const DEVIL_ADVOCATE: AgentPersona;
/**
 * Default personality text for each council agent.
 * These are used as fallbacks when no .md file exists.
 * Operators override by editing ~/.mypensieve/persona/{agent-name}.md
 */
export declare const DEFAULT_PERSONALITIES: Record<string, string>;
export declare const DEFAULT_AGENTS: AgentPersona[];
export declare const AVAILABLE_AGENTS: AgentPersona[];
export declare function getAgentByName(name: string): AgentPersona | undefined;
/**
 * Resolve which model an agent should use.
 * Priority: agent.model > tier_routing fallback from config.
 */
export declare function resolveAgentModel(agent: AgentPersona, defaultModel?: string): string;
//# sourceMappingURL=personas.d.ts.map