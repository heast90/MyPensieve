import type { ConfirmProvider } from "./dispatcher.js";
/**
 * Confirm providers for the gateway. Channels install one of these so the
 * dispatcher can request operator approval before executing destructive verbs.
 */
/**
 * Auto-policy provider for unattended contexts (daemon, scheduled echoes).
 * - "deny": reject all confirmation requests (safest).
 * - "allow": approve all confirmation requests (trusted automation only).
 */
export declare function createAutoPolicyConfirmProvider(policy: "deny" | "allow"): ConfirmProvider;
/**
 * CLI confirm provider. Prompts the operator interactively via stdin using
 * the same @clack/prompts library the init wizard uses. When stdin is not a
 * TTY (piped, redirected), returns a deny to avoid hanging.
 */
export declare function createCliConfirmProvider(): ConfirmProvider;
//# sourceMappingURL=confirm-providers.d.ts.map