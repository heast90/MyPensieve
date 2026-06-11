/**
 * Registry of skill implementations.
 * Maps skill names to handler functions.
 */
export class SkillRegistry {
    handlers = new Map();
    register(name, handler) {
        this.handlers.set(name, handler);
    }
    has(name) {
        return this.handlers.has(name);
    }
    get(name) {
        return this.handlers.get(name);
    }
    list() {
        return Array.from(this.handlers.keys());
    }
    /**
     * Execute a skill by name.
     */
    async execute(name, args, ctx) {
        const handler = this.handlers.get(name);
        if (!handler) {
            return {
                success: false,
                data: null,
                error: `Unknown skill: ${name}. Available: ${this.list().join(", ")}`,
            };
        }
        try {
            return await handler(args, ctx);
        }
        catch (err) {
            return {
                success: false,
                data: null,
                error: `Skill '${name}' threw: ${err instanceof Error ? err.message : String(err)}`,
            };
        }
    }
}
/**
 * Create a unified executor function for the gateway dispatcher.
 * Routes skill calls to the registry, MCP calls to a stub (Phase 5+).
 */
export function createUnifiedExecutor(registry, ctx) {
    return async (target, targetType, args) => {
        if (targetType === "skill" || targetType === "extension") {
            if (!registry.has(target)) {
                // Graceful stub for unregistered skills (e.g. external skill repos, future extensions)
                return {
                    status: "not_registered",
                    target,
                    targetType,
                    message: `Skill '${target}' is not registered. It may be an external skill or extension not yet installed.`,
                };
            }
            const result = await registry.execute(target, args, ctx);
            if (!result.success) {
                throw new Error(result.error ?? `Skill '${target}' failed`);
            }
            return result.data;
        }
        if (targetType === "mcp") {
            // MCP dispatch - stubs for now, real MCP client in later integration
            return { status: "mcp_not_connected", target, args };
        }
        throw new Error(`Unknown target type: ${targetType}`);
    };
}
//# sourceMappingURL=executor.js.map