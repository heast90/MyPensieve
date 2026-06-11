import { CheckpointManager } from "../memory/checkpoint.js";
import { DecisionsLayer } from "../memory/layers/decisions.js";
import { PersonaLayer } from "../memory/layers/persona.js";
import { ThreadsLayer } from "../memory/layers/threads.js";
import { MemoryQuery } from "../memory/query.js";
import { MemoryIndex } from "../memory/sqlite-index.js";
export interface ProjectState {
    /** Project binding slug (e.g. "cli/home-user-project") */
    binding: string;
    /** Absolute path to project data directory */
    projectDir: string;
    /** SQLite memory index */
    index: MemoryIndex;
    /** L1 Decisions layer */
    decisions: DecisionsLayer;
    /** L2 Threads layer */
    threads: ThreadsLayer;
    /** L3 Persona layer */
    persona: PersonaLayer;
    /** Unified memory query API */
    memoryQuery: MemoryQuery;
    /** Extractor checkpoint manager */
    checkpoint: CheckpointManager;
}
/**
 * Load or create a project's state.
 * Creates the project directory and initializes all memory layers.
 *
 * @param binding - Project binding slug (e.g. "cli/home-user-project")
 * @param projectsDir - Override for testing (defaults to ~/.mypensieve/projects/)
 */
export declare function loadProject(binding: string, projectsDir?: string): ProjectState;
/**
 * Close a project's resources (SQLite connection).
 */
export declare function closeProject(project: ProjectState): void;
/**
 * List all existing project bindings.
 */
export declare function listProjects(projectsDir?: string): string[];
//# sourceMappingURL=loader.d.ts.map