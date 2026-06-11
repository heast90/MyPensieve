export declare class SecretsWriteError extends Error {
    readonly cause?: unknown | undefined;
    constructor(message: string, cause?: unknown | undefined);
}
export interface WriteSecretResult {
    path: string;
    action: "created" | "updated";
}
/**
 * Write a JSON secret file into ~/.mypensieve/.secrets/ with mode 0600.
 * Creates the secrets dir if missing. Atomic: writes to a temp file and
 * renames. Secrets dir is expected to already be scaffolded at mode 0700.
 */
export declare function writeSecret(filename: string, data: Record<string, unknown>): WriteSecretResult;
//# sourceMappingURL=secrets-writer.d.ts.map