/**
 * Start the Telegram bot listener.
 *
 * Flow:
 *   1. Load config + validate Telegram channel is enabled
 *   2. Read bot token from secrets
 *   3. Create grammy bot with long-polling
 *   4. On each message: enforce allowlist, get/create Pi agent session, prompt, reply
 */
export declare function startTelegramListener(opts?: {
    configPath?: string;
}): Promise<void>;
//# sourceMappingURL=start.d.ts.map