import { codingTools, createAgentSession, } from "@mariozechner/pi-coding-agent";
import { readConfig } from "../config/index.js";
/**
 * Generate a project binding slug from channel type and cwd.
 */
export function getProjectBinding(channelType, identifier) {
    // Normalize path to a slug: /home/user/project -> home-user-project
    const slug = identifier
        .replace(/^\//, "")
        .replace(/\//g, "-")
        .replace(/[^a-zA-Z0-9_-]/g, "_");
    return `${channelType}/${slug}`;
}
/**
 * Create a MyPensieve session wrapping Pi's AgentSession.
 * This is the main entry point for starting an interactive session.
 *
 * - Loads and validates config
 * - Sets up Pi session with coding tools
 * - Passes through any additional Pi options
 */
export async function createMyPensieveSession(options) {
    const cwd = options.cwd ?? process.cwd();
    const config = readConfig(options.configPath);
    const projectBinding = getProjectBinding(options.channelType, cwd);
    const piOptions = {
        cwd,
        tools: codingTools,
        ...options.piOptions,
    };
    const result = await createAgentSession(piOptions);
    return {
        piSession: result.session,
        extensionsResult: result.extensionsResult,
        config,
        channelType: options.channelType,
        projectBinding,
    };
}
//# sourceMappingURL=session.js.map