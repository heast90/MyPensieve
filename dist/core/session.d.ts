import { type AgentSession, type CreateAgentSessionOptions, type CreateAgentSessionResult } from "@mariozechner/pi-coding-agent";
import { type Config } from "../config/index.js";
export interface MyPensieveSessionOptions {
    /** Working directory for this session */
    cwd?: string;
    /** Channel type (affects binding validation and escape hatch) */
    channelType: "cli" | "telegram";
    /** Override config path (for testing) */
    configPath?: string;
    /** Additional Pi session options (pass-through) */
    piOptions?: Partial<CreateAgentSessionOptions>;
}
export interface MyPensieveSession {
    /** The underlying Pi AgentSession */
    piSession: AgentSession;
    /** Pi extension result */
    extensionsResult: CreateAgentSessionResult["extensionsResult"];
    /** The loaded config */
    config: Config;
    /** Channel type for this session */
    channelType: "cli" | "telegram";
    /** Project binding slug (e.g. "cli/my-project") */
    projectBinding: string;
}
/**
 * Generate a project binding slug from channel type and cwd.
 */
export declare function getProjectBinding(channelType: string, identifier: string): string;
/**
 * Create a MyPensieve session wrapping Pi's AgentSession.
 * This is the main entry point for starting an interactive session.
 *
 * - Loads and validates config
 * - Sets up Pi session with coding tools
 * - Passes through any additional Pi options
 */
export declare function createMyPensieveSession(options: MyPensieveSessionOptions): Promise<MyPensieveSession>;
//# sourceMappingURL=session.d.ts.map