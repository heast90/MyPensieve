import type { SkillHandler } from "./executor.js";
/**
 * Memory-extract skill.
 * Thin wrapper around runExtraction so the agent can trigger the nightly
 * pipeline on demand via the `dispatch` verb (action="memory.extract").
 *
 * The dispatch verb passes args as `{ action, params, confirm }`. When invoked
 * through dispatch, underscore-prefixed params (test-only hooks) are stripped
 * before being honored - this prevents a remote peer from using them to
 * redirect reads/writes to arbitrary paths.
 *
 * Params (all optional):
 *   all           boolean  - reprocess every session (reset checkpoint)
 *   since         string   - ISO timestamp lower bound
 *   dry_run       boolean  - run without writing to layers/checkpoint
 *   verbose       boolean  - verbose stdout progress
 *
 * Direct-call-only (never honored through dispatch):
 *   _complete, _sessionsDir, _projectsDir
 */
export declare const memoryExtractHandler: SkillHandler;
//# sourceMappingURL=memory-extract.d.ts.map