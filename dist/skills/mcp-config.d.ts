/**
 * MCP server configurations for the 6 MVP MCPs.
 * These are used by the install wizard to write MCP config.
 */
export interface McpServerConfig {
    name: string;
    description: string;
    command: string;
    args: string[];
    env?: Record<string, string>;
    verbs: string[];
    authRequired: boolean;
    installNote?: string;
}
export declare const MCP_CONFIGS: McpServerConfig[];
/**
 * Generate MCP server config JSON for Pi's mcp-servers.json format.
 */
export declare function generateMcpServersConfig(): Record<string, {
    command: string;
    args: string[];
    env?: Record<string, string>;
}>;
//# sourceMappingURL=mcp-config.d.ts.map