import { CronJob } from "cron";
import type { Config } from "../../config/schema.js";
/** Path to the echoes state file (read by the extension for prompt injection) */
export declare const ECHOES_STATE_PATH: string;
/** Pending daily-log reminders surfaced to the operator on next session. */
export declare const DAILY_LOG_REMINDERS_PATH: string;
/** Echo run log - every echo firing records here for audit / agent awareness. */
export declare const ECHO_EVENTS_PATH: string;
export interface Echo {
    name: string;
    description: string;
    cronExpression: string;
    timezone: string;
    job: CronJob;
}
export declare class EchoScheduler {
    private echoes;
    private timezone;
    constructor(timezone: string);
    /**
     * Register an echo. Replaces any existing echo with the same name.
     */
    register(name: string, cronExpression: string, description: string, callback: () => void | Promise<void>): void;
    /**
     * Unregister and stop an echo.
     */
    unregister(name: string): void;
    /**
     * Persist current echo state to disk so the extension can read it.
     */
    private persistState;
    /**
     * Register all echoes from MyPensieve config.
     * Called once at daemon startup.
     */
    registerFromConfig(config: Config): void;
    /**
     * Stop all echoes (for shutdown).
     */
    stopAll(): void;
    /**
     * List registered echoes (for agent context injection and status display).
     */
    list(): Array<{
        name: string;
        description: string;
        cron: string;
        nextRun: Date | null;
    }>;
    /**
     * Format echoes for system prompt injection so the agent knows what's scheduled.
     */
    formatForPrompt(): string;
}
//# sourceMappingURL=index.d.ts.map