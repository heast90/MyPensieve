export declare class DirectoryScaffoldError extends Error {
    readonly cause?: unknown | undefined;
    constructor(message: string, cause?: unknown | undefined);
}
interface ScaffoldResult {
    created: string[];
    existed: string[];
}
/**
 * Create the ~/.mypensieve/ directory tree with correct permissions.
 * Safe to call multiple times (idempotent).
 */
export declare function scaffoldDirectories(): ScaffoldResult;
/**
 * Verify the directory scaffold is intact and permissions are correct.
 * Used by `mypensieve doctor`.
 */
export declare function verifyDirectories(): {
    ok: boolean;
    issues: string[];
};
export {};
//# sourceMappingURL=directories.d.ts.map