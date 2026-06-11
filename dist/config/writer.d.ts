import { type Config } from "./schema.js";
export declare class ConfigWriteError extends Error {
    readonly cause?: unknown | undefined;
    constructor(message: string, cause?: unknown | undefined);
}
/**
 * Write config atomically: write to temp file, then rename.
 * Sets mode 0444 (read-only) after write.
 * Only used by `mypensieve init` and `mypensieve config edit`.
 *
 * Validates the config before writing - will not write invalid config.
 */
export declare function writeConfig(config: Config, configPath?: string): void;
//# sourceMappingURL=writer.d.ts.map