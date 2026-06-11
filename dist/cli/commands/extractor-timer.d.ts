/**
 * Translate a 5-field cron expression into a systemd OnCalendar string.
 * Supports the patterns we actually emit (numeric minute/hour, '*' for the rest).
 * Falls back to "daily" if the expression is anything we don't recognize.
 */
export declare function cronToOnCalendar(cron: string): string;
export declare function installExtractorTimer(): Promise<void>;
export declare function uninstallExtractorTimer(): Promise<void>;
export declare function extractorTimerStatus(): Promise<void>;
//# sourceMappingURL=extractor-timer.d.ts.map