/** Root directory for all loadouts. */
export declare const LOADOUTS_DIR: string;
export declare const DEFAULT_LOADOUT_NAME = "default";
export interface LoadoutMeta {
    name: string;
    identity_prompt: string;
    personality?: string;
    created_at: string;
    description?: string;
}
export interface LoadoutInfo {
    name: string;
    active: boolean;
    meta: LoadoutMeta;
}
export declare class LoadoutError extends Error {
    constructor(message: string);
}
/** Validate a loadout name. Rejects path separators and reserved names. */
export declare function isValidLoadoutName(name: string): boolean;
/**
 * Ensure the loadouts directory exists. If no loadouts exist yet but a
 * persona is already in config, seed a "default" loadout from it. This
 * is the one-shot migration path from the pre-loadout world.
 */
export declare function ensureLoadoutsInitialized(configPath?: string): void;
/** List all loadout directory names (sorted). */
export declare function listLoadoutNames(): string[];
/** Read a single loadout's metadata. Throws LoadoutError if missing/invalid. */
export declare function readLoadout(name: string): LoadoutMeta;
/** Write a loadout to disk (both meta.json and persona.md). */
export declare function writeLoadout(meta: LoadoutMeta): void;
/** List loadouts with their active status. */
export declare function listLoadouts(configPath?: string): LoadoutInfo[];
/** Resolve the currently-active loadout name. Falls back to "default". */
export declare function getActiveLoadoutName(configPath?: string): string;
/** Switch the active loadout by copying its contents into config.agent_persona. */
export declare function switchLoadout(name: string, configPath?: string): LoadoutMeta;
/**
 * Create (or overwrite) a loadout.
 * If overwrite is false and the loadout exists, throws.
 */
export declare function createLoadout(meta: LoadoutMeta, opts?: {
    overwrite?: boolean;
}): LoadoutMeta;
/**
 * Delete a loadout. Refuses to delete the currently-active loadout.
 */
export declare function deleteLoadout(name: string, configPath?: string): void;
//# sourceMappingURL=persona-loadouts.d.ts.map