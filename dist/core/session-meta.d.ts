export type ChannelType = "cli" | "telegram";
export interface SessionMeta {
    session_id: string;
    channel_type: ChannelType;
    peer_id?: string;
    timestamp: string;
}
/** Persist session metadata on session_start. Best-effort; never throws. */
export declare function writeSessionMeta(meta: SessionMeta): void;
/** Read metadata for a session. Returns null if the marker doesn't exist. */
export declare function readSessionMeta(sessionId: string): SessionMeta | null;
//# sourceMappingURL=session-meta.d.ts.map