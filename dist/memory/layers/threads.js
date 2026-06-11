import crypto from "node:crypto";
import path from "node:path";
import { appendJsonl, readJsonlSync, writeJsonlAtomic } from "../../utils/jsonl.js";
/**
 * L2 Threads layer.
 * JSONL source of truth, SQLite index for fast status/project queries.
 */
export class ThreadsLayer {
    jsonlPath;
    index;
    constructor(projectDir, index) {
        this.jsonlPath = path.join(projectDir, "threads.jsonl");
        this.index = index;
    }
    createThread(opts) {
        const now = new Date().toISOString();
        const thread = {
            id: `t-${crypto.randomUUID()}`,
            created_at: now,
            updated_at: now,
            project: opts.project,
            title: opts.title,
            status: "open",
            messages: [opts.firstMessage],
            tags: opts.tags ?? [],
        };
        appendJsonl(this.jsonlPath, thread);
        this.index.indexThread(thread);
        return thread;
    }
    applyUpdate(update) {
        const threads = this.readAll();
        if (update.thread_id === "new") {
            if (!update.title || !update.message)
                return null;
            return this.createThread({
                project: update.message.role === "operator" ? "default" : "default",
                title: update.title,
                firstMessage: update.message,
            });
        }
        const thread = threads.find((t) => t.id === update.thread_id);
        if (!thread)
            return null;
        thread.messages.push(update.message);
        thread.updated_at = new Date().toISOString();
        if (update.new_status) {
            thread.status = update.new_status;
        }
        // Rewrite JSONL with updated thread
        writeJsonlAtomic(this.jsonlPath, threads);
        this.index.indexThread(thread);
        return thread;
    }
    query(opts) {
        return this.index.queryThreads({
            project: opts.project,
            status: opts.status,
            limit: opts.limit,
        });
    }
    getThread(id) {
        return this.readAll().find((t) => t.id === id);
    }
    readAll() {
        return readJsonlSync(this.jsonlPath);
    }
    rebuildIndex() {
        const threads = this.readAll();
        for (const t of threads) {
            this.index.indexThread(t);
        }
        return threads.length;
    }
}
//# sourceMappingURL=threads.js.map