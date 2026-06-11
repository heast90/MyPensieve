import type { BackupConfig } from "../../config/schema.js";
export interface BackupResult {
    success: boolean;
    archivePath?: string;
    sizeBytes?: number;
    error?: string;
    duration_ms: number;
}
/**
 * Create a backup archive of ~/.mypensieve/ + ~/.pi/agent/sessions/.
 */
export declare function createBackup(config: BackupConfig, destination?: string): BackupResult;
/**
 * Verify a backup archive is valid.
 */
export declare function verifyBackup(archivePath: string): {
    valid: boolean;
    error?: string;
};
/**
 * Prune old backups beyond retention period.
 */
export declare function pruneBackups(backupDir: string, retentionDays: number): number;
//# sourceMappingURL=engine.d.ts.map