import { type DecisionSynthesisResult, type PersonaSynthesisResult } from "./synthesizer.js";
import type { Decision, PersonaDelta } from "./types.js";
export interface SynthesisRunOptions {
    /** Apply changes (rewrite decisions.jsonl, mark deltas applied). Default false. */
    apply?: boolean;
    /** Limit to a single project binding. Default: all projects. */
    project?: string;
    /** Override projects directory (tests). */
    projectsDir?: string;
}
export interface SynthesisProjectReport {
    binding: string;
    decisions: DecisionSynthesisResult;
    persona: PersonaSynthesisResult;
    applied: boolean;
}
export interface SynthesisRunResult {
    projects_scanned: number;
    total_decisions_before: number;
    total_duplicates_removed: number;
    total_deltas_applied: number;
    per_project: SynthesisProjectReport[];
}
/**
 * Run synthesis across one or more projects.
 *
 * Report-only (`apply: false`):
 *   - Reads decisions and persona deltas from disk
 *   - Returns what WOULD change, without mutating state
 *
 * Apply mode (`apply: true`):
 *   - Atomically rewrites decisions.jsonl with the canonical (de-duped) set
 *   - Marks consumed persona deltas as applied in the SQLite index
 */
export declare function runSynthesis(opts?: SynthesisRunOptions): SynthesisRunResult;
/** Format a run result into a human-readable text report. */
export declare function formatSynthesisReport(result: SynthesisRunResult): string;
export type { Decision, PersonaDelta };
//# sourceMappingURL=synthesizer-runner.d.ts.map