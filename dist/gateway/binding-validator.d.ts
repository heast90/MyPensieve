import type { Channels } from "../config/schema.js";
export declare class BindingValidationError extends Error {
    constructor(message: string);
}
/**
 * Validate channel configuration at session start (fail-fast).
 * Throws BindingValidationError if the config is invalid.
 *
 * This is the enforcement point for:
 * - Telegram hard-block on tool() escape hatch
 * - Channel-specific skill restrictions
 */
export declare function validateChannelBinding(channelType: "cli" | "telegram", channels: Channels): void;
/**
 * Check if the tool() escape hatch is allowed for this channel.
 */
export declare function isEscapeHatchAllowed(channelType: "cli" | "telegram", channels: Channels): boolean;
//# sourceMappingURL=binding-validator.d.ts.map