import { type Config } from "./schema.js";
export declare class ConfigReadError extends Error {
    readonly cause?: unknown | undefined;
    constructor(message: string, cause?: unknown | undefined);
}
/**
 * Read and validate the MyPensieve config file.
 * Returns a fully typed, validated Config object.
 * Throws ConfigReadError if the file is missing, unreadable, or invalid.
 */
export declare function readConfig(configPath?: string): Config;
//# sourceMappingURL=reader.d.ts.map