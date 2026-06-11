export interface InstallExtensionResult {
    bridgePath: string;
    targetPath: string;
    action: "created" | "updated";
}
export declare class ExtensionInstallError extends Error {
    readonly cause?: unknown | undefined;
    constructor(message: string, cause?: unknown | undefined);
}
/**
 * Install a bridge file at ~/.pi/agent/extensions/mypensieve/index.js that
 * re-exports MyPensieve's compiled Pi extension.
 *
 * Pi's extension loader scans ~/.pi/agent/extensions/ for subdirectories
 * containing an `index.js`, `index.ts`, or `package.json` with a pi manifest.
 * We write a tiny re-export bridge whose absolute path resolves to the actual
 * MyPensieve install location (wherever npm installed us), so Pi can load our
 * extension factory without needing mypensieve on its module resolution path.
 */
export declare function installMyPensieveExtension(): InstallExtensionResult;
//# sourceMappingURL=extension-installer.d.ts.map