import type { MemoryIndex } from "../sqlite-index.js";
import type { Thread, ThreadMessage, ThreadStatus, ThreadUpdate } from "../types.js";
/**
 * L2 Threads layer.
 * JSONL source of truth, SQLite index for fast status/project queries.
 */
export declare class ThreadsLayer {
    private jsonlPath;
    private index;
    constructor(projectDir: string, index: MemoryIndex);
    createThread(opts: {
        project: string;
        title: string;
        firstMessage: ThreadMessage;
        tags?: string[];
    }): Thread;
    applyUpdate(update: ThreadUpdate): Thread | null;
    query(opts: {
        project?: string;
        status?: ThreadStatus;
        limit?: number;
    }): (Omit<Thread, "messages"> & {
        message_count: number;
    })[];
    getThread(id: string): Thread | undefined;
    readAll(): Thread[];
    rebuildIndex(): number;
}
//# sourceMappingURL=threads.d.ts.map