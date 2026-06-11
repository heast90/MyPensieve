import type { Config } from "../../config/schema.js";
import { type ConfirmProvider, GatewayDispatcher } from "../../gateway/dispatcher.js";
import { type ProjectState } from "../../projects/loader.js";
export interface PeerSession {
    peerId: string;
    binding: string;
    project: ProjectState;
    dispatcher: GatewayDispatcher;
    lastActivity: number;
    createdAt: number;
}
/**
 * Manages Telegram peer sessions.
 * One session per peer_id, with inactivity timeout.
 */
export declare class PeerSessionManager {
    private sessions;
    private timeoutMs;
    private config;
    private projectsDir?;
    private confirmProvider?;
    constructor(config: Config, opts?: {
        timeoutMs?: number;
        projectsDir?: string;
        confirmProvider?: ConfirmProvider;
    });
    /**
     * Check if a peer is allowed to use the bot.
     * Returns false if allowed_peers is configured and peer is not in the list.
     */
    isPeerAllowed(peerId: string): boolean;
    /**
     * Check if group messages are allowed.
     */
    isGroupAllowed(): boolean;
    /**
     * Get or create a session for a peer.
     * Throws if the peer is not in the allowed list.
     */
    getOrCreate(peerId: string): PeerSession;
    /**
     * Check if a peer has an active session.
     */
    has(peerId: string): boolean;
    /**
     * Close a specific peer session.
     */
    close(peerId: string): void;
    /**
     * Close sessions that have been inactive for longer than the timeout.
     * Returns the number of sessions closed.
     */
    reapInactive(): number;
    /**
     * Close all sessions (for daemon shutdown).
     */
    closeAll(): void;
    /**
     * Get session count (for monitoring).
     */
    count(): number;
    /**
     * List all active peer IDs.
     */
    activePeers(): string[];
}
export declare class PeerNotAllowedError extends Error {
    readonly peerId: string;
    constructor(peerId: string);
}
//# sourceMappingURL=sessions.d.ts.map