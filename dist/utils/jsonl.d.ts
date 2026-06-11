export declare class JsonlError extends Error {
    readonly cause?: unknown | undefined;
    constructor(message: string, cause?: unknown | undefined);
}
/**
 * Append a single record to a JSONL file.
 * Creates the file and parent directories if they don't exist.
 * Atomic: writes are newline-terminated to prevent partial records.
 */
export declare function appendJsonl<T>(filePath: string, record: T): void;
/**
 * Append multiple records to a JSONL file in a single write.
 * More efficient than calling appendJsonl in a loop.
 */
export declare function appendJsonlBatch<T>(filePath: string, records: T[]): void;
/**
 * Read all records from a JSONL file synchronously.
 * Returns an empty array if the file doesn't exist.
 * Skips blank lines. Throws on malformed JSON lines.
 */
export declare function readJsonlSync<T>(filePath: string): T[];
/**
 * Stream records from a JSONL file line by line.
 * Memory-efficient for large files.
 * Returns an async iterable of parsed records.
 */
export declare function readJsonlStream<T>(filePath: string): AsyncGenerator<T>;
/**
 * Query JSONL records with a filter function.
 * Reads the entire file - use readJsonlStream for large files.
 */
export declare function queryJsonl<T>(filePath: string, filter: (record: T) => boolean): T[];
/**
 * Count records in a JSONL file matching an optional filter.
 */
export declare function countJsonl<T>(filePath: string, filter?: (record: T) => boolean): number;
/**
 * Write a JSONL file atomically (temp + rename).
 * Used for rewriting/compacting files.
 */
export declare function writeJsonlAtomic<T>(filePath: string, records: T[]): void;
//# sourceMappingURL=jsonl.d.ts.map