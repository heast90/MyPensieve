import type { DailyLogEntry, Decision, PersonaDelta, Thread } from "./types.js";
/**
 * SQLite derived index for fast queries across memory layers.
 * Source of truth is always the JSONL files - this is a read-optimized index.
 *
 * Uses WAL mode for concurrent read safety.
 */
export declare class MemoryIndex {
    private db;
    constructor(dbPath: string);
    private migrate;
    indexDecision(d: Decision): void;
    queryDecisions(opts: {
        project?: string;
        since?: string;
        minConfidence?: number;
        limit?: number;
    }): Decision[];
    indexThread(t: Thread): void;
    queryThreads(opts: {
        project?: string;
        status?: string;
        limit?: number;
    }): Array<Omit<Thread, "messages"> & {
        message_count: number;
    }>;
    indexPersonaDelta(d: PersonaDelta): void;
    queryPendingDeltas(limit?: number): PersonaDelta[];
    markDeltaApplied(id: string): void;
    indexDailyLog(entry: DailyLogEntry): void;
    queryMoodTrends(opts: {
        project?: string;
        days?: number;
    }): {
        avg_mood: number | null;
        avg_energy: number | null;
        period_days: number;
    };
    searchDecisions(query: string, opts?: {
        project?: string;
        limit?: number;
    }): Decision[];
    getStats(): {
        decisions: number;
        threads: number;
        open_threads: number;
        persona_deltas: number;
        pending_deltas: number;
        daily_logs: number;
    };
    close(): void;
}
//# sourceMappingURL=sqlite-index.d.ts.map