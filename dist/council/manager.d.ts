import type { CouncilResult } from "../memory/types.js";
export type SpeakerMode = "phase-driven" | "round_robin" | "auto" | "manual";
export interface AgentPersona {
    name: string;
    description: string;
    /** Direct model assignment: "provider/model" (e.g. "ollama-cloud/nemotron-3-super", "anthropic/claude-sonnet-4-6").
     *  If not set, falls back to config.tier_routing default. */
    model?: string;
    /** @deprecated Use `model` instead. Kept as fallback key into tier_routing config. */
    tierHint?: string;
    canBeConvened: boolean;
    systemPrompt: string;
}
export interface CouncilConfig {
    topic: string;
    agents: AgentPersona[];
    speakerMode: SpeakerMode;
    maxRounds: number;
    checkpointPath?: string;
}
export interface AgentTurn {
    agent: string;
    phase: string;
    content: string;
    timestamp: string;
}
/**
 * Council Manager.
 * Orchestrates multi-agent deliberation using shared transcript.
 * Structurally identical to AutoGen GroupChat.
 *
 * Every persona sees the FULL shared transcript every turn (Cognition rule).
 */
export declare class CouncilManager {
    private config;
    private transcript;
    private structuredChannels;
    constructor(config: CouncilConfig);
    /**
     * Run a full deliberation.
     * Returns the council result with consensus tracking.
     *
     * In full implementation, each agent turn calls pi-ai.complete()
     * with the shared transcript + agent's system prompt.
     * MVP simulates the framework.
     */
    deliberate(agentResponder?: (agent: AgentPersona, transcript: AgentTurn[], phase: string) => Promise<string>): Promise<CouncilResult>;
    private getPhases;
    private selectSpeakers;
    private analyzeConsensus;
    private extractRecommendations;
    /** Get the full transcript (for Cognition rule verification) */
    getTranscript(): readonly AgentTurn[];
}
//# sourceMappingURL=manager.d.ts.map