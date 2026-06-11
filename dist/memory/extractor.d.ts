import type { Config } from "../config/schema.js";
import type { ExtractorCheckpoint } from "./types.js";
/**
 * Function signature for a chat completion. Injectable so tests can stub
 * the LLM without standing up an Ollama mock server.
 */
export type CompleteFn = (args: {
    model: string;
    system: string;
    prompt: string;
}) => Promise<{
    ok: boolean;
    text: string;
    error?: string;
}>;
export interface RunExtractionOptions {
    /** Loaded config (provides model + cron). Required unless `model` is supplied. */
    config?: Config;
    /** Override: explicit model id (e.g. "ollama/llama3.1"). Wins over config. */
    model?: string;
    /** Override: where Pi sessions live. Useful for tests. */
    sessionsDir?: string;
    /** Override: where MyPensieve projects live. Useful for tests. */
    projectsDir?: string;
    /** Reset checkpoint and re-process every session. */
    resetCheckpoint?: boolean;
    /** Process sessions started after this ISO timestamp (inclusive). Wins over checkpoint. */
    since?: string;
    /** When true, run extraction but do not write to layers/checkpoint. */
    dryRun?: boolean;
    /** When true, write detailed progress to stdout. */
    verbose?: boolean;
    /** Inject a custom completion function. Defaults to provider-routed shim via buildCompleteFn. */
    complete?: CompleteFn;
}
export interface RunExtractionResult {
    processedSessions: number;
    skippedSessions: number;
    decisionsAdded: number;
    threadsAdded: number;
    personaDeltasAdded: number;
    dryRun: boolean;
    failures: Array<{
        sessionPath: string;
        error: string;
    }>;
}
/**
 * Main entry point. Reads new Pi sessions since the last checkpoint,
 * asks the configured LLM to distill each into decisions/threads/persona deltas,
 * and writes them to the appropriate project's layers.
 */
export declare function runExtraction(opts?: RunExtractionOptions): Promise<RunExtractionResult>;
interface RawExtraction {
    decisions?: Array<{
        content?: unknown;
        tags?: unknown;
    }>;
    thread_updates?: Array<{
        title?: unknown;
        summary?: unknown;
    }>;
    persona_deltas?: Array<{
        field?: unknown;
        delta_type?: unknown;
        content?: unknown;
    }>;
}
/**
 * Best-effort parser. Tolerates surrounding whitespace, code fences, or trailing prose
 * because not every local model is perfectly behaved.
 */
export declare function parseExtractionJson(raw: string): RawExtraction;
export declare function getAnchorCheckpoint(projectsDir?: string): ExtractorCheckpoint | null;
export declare function writeAnchorCheckpoint(checkpoint: ExtractorCheckpoint, projectsDir?: string): void;
export declare function resetAnchorCheckpoint(projectsDir?: string): void;
/**
 * Read the per-channel anchor map. Returns {} when the file is absent or
 * unreadable - callers treat that as "no checkpoints yet, start from scratch".
 */
export declare function readPerChannelAnchors(projectsDir?: string): Record<string, ExtractorCheckpoint>;
/** Write the per-channel anchor map atomically. */
export declare function writePerChannelAnchors(anchors: Record<string, ExtractorCheckpoint>, projectsDir?: string): void;
/** Reset the per-channel anchors (used by --all / resetCheckpoint). */
export declare function resetPerChannelAnchors(projectsDir?: string): void;
export {};
//# sourceMappingURL=extractor.d.ts.map