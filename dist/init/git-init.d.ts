export interface GitInitResult {
    initialized: boolean;
    alreadyExists: boolean;
    error?: string;
}
/**
 * Initialize git in ~/.mypensieve/ if not already initialized.
 * Writes .gitignore and creates an initial commit.
 */
export declare function initGitRepo(): GitInitResult;
/**
 * Commit current state with a message.
 * Used by self-healing after fixes, config writes, persona updates.
 * No-op if git is not initialized.
 */
export declare function commitState(message: string): boolean;
/**
 * Get the last N commits (for doctor/status display).
 */
export declare function getRecentCommits(count?: number): string[];
//# sourceMappingURL=git-init.d.ts.map