import type { Api, Bot } from "grammy";
import type { ConfirmProvider } from "../../gateway/dispatcher.js";
/** Telegram message API surface we need - narrow subset of grammy's Bot. */
export interface TelegramSender {
    sendMessage: Api["sendMessage"];
}
export interface TelegramConfirmRegistry {
    /** Peer this registry is scoped to; callbacks from other peers are ignored. */
    readonly peerId: string;
    /** Resolve a pending confirmation. Returns true if the id was pending. */
    resolve(requestId: string, approved: boolean, reason?: string): boolean;
}
export interface TelegramConfirmProviderOptions {
    /** Bot sender (or any object with a sendMessage compatible signature). */
    bot: TelegramSender;
    /** Peer to receive the confirmation prompt. */
    peerId: string;
    /** Auto-deny after this many milliseconds. Default 60s. */
    timeoutMs?: number;
}
/**
 * Create a confirm provider and a companion registry. The provider is passed
 * to the dispatcher; the registry is used by a grammy `callback_query` handler
 * to resolve pending prompts when the operator taps Approve/Deny.
 */
export declare function createTelegramConfirmProvider(opts: TelegramConfirmProviderOptions): {
    provider: ConfirmProvider;
    registry: TelegramConfirmRegistry;
};
/**
 * Register a grammy `callback_query` handler that looks up the pending
 * confirmation by request-id embedded in the button payload. Payloads have
 * shape `confirm:<requestId>:<yes|no>`.
 *
 * The registry argument must be the same object returned by the matching
 * `createTelegramConfirmProvider` call; typically one per peer.
 */
export declare function attachConfirmCallbackHandler(bot: Bot, getRegistryForPeer: (peerId: string) => TelegramConfirmRegistry | undefined): void;
//# sourceMappingURL=confirm-provider.d.ts.map