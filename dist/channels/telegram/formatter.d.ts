/**
 * Split a message into Telegram-compatible chunks (max 4096 chars).
 * Tries to split at newlines, then at spaces, then hard split.
 */
export declare function chunkMessage(text: string): string[];
/**
 * Escape special characters for Telegram MarkdownV2.
 * Preserves code blocks (``` ... ```) and inline code (` ... `) by
 * only escaping text outside of those regions.
 */
export declare function escapeMarkdownV2(text: string): string;
/**
 * Convert markdown to Telegram-compatible MarkdownV2 format.
 * Escapes special characters and converts headers to bold.
 */
export declare function toTelegramMarkdown(text: string): string;
/**
 * Sanitize agent output before sending to Telegram.
 * Redacts secrets that the agent may have read from allowed paths
 * (e.g. ~/.mypensieve/.secrets/) and echoed in its response.
 */
export declare function sanitizeOutput(text: string): string;
//# sourceMappingURL=formatter.d.ts.map