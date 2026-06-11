/**
 * Pi Agent beforeToolCall hook that enforces filesystem guardrails.
 *
 * Intercepts read/write/edit/bash tool calls and checks them against
 * the security policy before allowing execution.
 */
import type { BeforeToolCallContext, BeforeToolCallResult } from "@mariozechner/pi-agent-core";
/**
 * Create a beforeToolCall guard for the given working directory.
 */
export declare function createToolGuard(cwd: string): (context: BeforeToolCallContext) => Promise<BeforeToolCallResult | undefined>;
//# sourceMappingURL=tool-guard.d.ts.map