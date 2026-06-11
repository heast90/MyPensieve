export interface Decision {
    id: string;
    timestamp: string;
    session_id: string;
    project: string;
    content: string;
    confidence: number;
    source: "manual" | "auto";
    tags: string[];
    supersedes?: string;
}
export type ThreadStatus = "open" | "closed" | "stale";
export interface Thread {
    id: string;
    created_at: string;
    updated_at: string;
    project: string;
    title: string;
    status: ThreadStatus;
    messages: ThreadMessage[];
    tags: string[];
}
export interface ThreadMessage {
    timestamp: string;
    session_id: string;
    role: "operator" | "agent" | "system";
    content: string;
}
export interface PersonaDelta {
    id: string;
    timestamp: string;
    session_id: string;
    field: string;
    delta_type: "add" | "update" | "contradict";
    content: string;
    confidence: number;
    applied: boolean;
    contradiction_check?: {
        is_contradiction: boolean;
        confidence: number;
        explanation: string;
    };
}
export interface SemanticEntry {
    id: string;
    timestamp: string;
    project: string;
    content: string;
    embedding?: number[];
    source_layer: "decisions" | "threads" | "persona" | "journal";
    source_id: string;
}
export interface ExtractorCheckpoint {
    last_processed_session_id: string;
    last_processed_timestamp: string;
    total_sessions_processed: number;
    last_run_status: "success" | "partial" | "failed";
    last_run_error?: string;
}
export interface ExtractionResult {
    session_id: string;
    timestamp: string;
    decisions: Decision[];
    thread_updates: ThreadUpdate[];
    persona_deltas: PersonaDelta[];
}
export interface ThreadUpdate {
    thread_id: string;
    title?: string;
    message: ThreadMessage;
    new_status?: ThreadStatus;
}
export interface DailyLogEntry {
    date: string;
    timestamp: string;
    project: string;
    wins: string[];
    blockers: string[];
    mood_score: number;
    mood_text: string;
    energy_score: number;
    energy_text: string;
    remember_tomorrow: string;
    weekly_review_flag: boolean;
    digest: DailyDigest;
}
export interface DailyDigest {
    decisions_count: number;
    open_threads_count: number;
    cost_summary: Record<string, number>;
    errors_count: number;
    sessions_count: number;
}
export interface CouncilResult {
    deliberation_id: string;
    timestamp: string;
    topic: string;
    agents: string[];
    phases_completed: number;
    total_rounds: number;
    synthesis: string;
    consensus: boolean;
    dissent: string[];
    recommendations: string[];
    structured_channels: Record<string, string>;
}
export interface CouncilCheckpoint {
    deliberation_id: string;
    phase: string;
    agent: string;
    turn_number: number;
    content_hash: string;
    timestamp: string;
}
//# sourceMappingURL=types.d.ts.map