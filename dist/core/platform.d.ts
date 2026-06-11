export type Platform = "linux" | "darwin" | "windows" | "unknown";
export declare function detectPlatform(): Platform;
/**
 * Set file permissions (no-op on Windows where NTFS ACLs handle security).
 */
export declare function setFilePermissions(filePath: string, mode: number): void;
/**
 * Set directory permissions (no-op on Windows).
 */
export declare function setDirPermissions(dirPath: string, mode: number): void;
/**
 * Check if a file has the expected permissions (always true on Windows).
 */
export declare function checkPermissions(filePath: string, expectedMode: number): boolean;
/**
 * Get the daemon service type for this platform.
 */
export declare function getDaemonType(): "systemd" | "launchd" | "windows-service" | "unsupported";
//# sourceMappingURL=platform.d.ts.map