/**
 * Start an interactive CLI session.
 *
 * Wires MyPensieve config -> Pi agent runtime:
 *   1. Load + validate MyPensieve config
 *   2. Resolve the default model (currently Ollama Cloud only)
 *   3. Build a Pi runtime factory that registers the Ollama provider on
 *      the cwd-bound ModelRegistry before creating the session
 *   4. Hand off to Pi's InteractiveMode for the TUI loop
 *
 * The MyPensieve Pi extension bridge (installed by `mypensieve init`) is
 * auto-discovered by Pi from ~/.pi/agent/extensions/mypensieve/, so session
 * lifecycle hooks (session_start, context, turn_end, session_shutdown) fire
 * automatically once the runtime starts.
 */
export declare function startCliSession(opts?: {
    configPath?: string;
}): Promise<void>;
//# sourceMappingURL=start.d.ts.map