import type { ExtensionFactory } from "@mariozechner/pi-coding-agent";
/**
 * MyPensieve's main Pi extension factory.
 *
 * This extension is loaded by Pi's extension system from:
 *   ~/.pi/agent/extensions/mypensieve/index.ts
 *
 * It hooks into Pi's lifecycle events to provide:
 * - Session start: config validation, channel binding check
 * - Before agent start: inject persona/bootstrap into system prompt
 * - Turn end: capture decisions and thread updates for extraction
 * - Session shutdown: run the session-end extractor
 */
export declare function createMyPensieveExtension(overrides?: {
    configPath?: string;
    channelType?: "cli" | "telegram";
}): ExtensionFactory;
/**
 * Default export for Pi's extension loader.
 * When Pi loads ~/.pi/agent/extensions/mypensieve/index.ts,
 * it calls the default export as an ExtensionFactory.
 */
declare const _default: ExtensionFactory;
export default _default;
//# sourceMappingURL=extension.d.ts.map