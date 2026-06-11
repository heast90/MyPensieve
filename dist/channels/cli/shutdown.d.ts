import type { ProjectState } from "../../projects/loader.js";
/**
 * Register shutdown handlers for clean session teardown.
 * Ensures memory index is closed and extractor can run.
 *
 * @param project - The active project state
 * @param onShutdown - Optional callback for additional shutdown logic (e.g. extractor)
 */
export declare function registerShutdownHandlers(project: ProjectState, onShutdown?: () => Promise<void> | void): void;
//# sourceMappingURL=shutdown.d.ts.map