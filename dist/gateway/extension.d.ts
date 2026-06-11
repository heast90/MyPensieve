import type { ExtensionFactory } from "@mariozechner/pi-coding-agent";
import { type ConfirmProvider, type SkillExecutor } from "./dispatcher.js";
/**
 * Create the gateway extension factory.
 *
 * This extension:
 * 1. On session_start: loads routing tables, builds verb tools, replaces agent's tool list
 * 2. Optionally adds the tool() escape hatch if the channel allows it
 * 3. All agent-tool interaction goes through the 8 verb gateway
 */
export declare function createGatewayExtension(options: {
    channelType: "cli" | "telegram";
    project: string;
    executor: SkillExecutor;
    confirmProvider?: ConfirmProvider;
    configPath?: string;
    metaSkillsDir?: string;
}): ExtensionFactory;
//# sourceMappingURL=extension.d.ts.map