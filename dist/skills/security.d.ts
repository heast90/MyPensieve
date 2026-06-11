import type { SkillHandler } from "./executor.js";
/**
 * CVE Monitor skill.
 * Wraps cve-intel MCP + osv-scanner CLI.
 * Diff-only alerts - only surfaces new findings since last check.
 */
export declare const cveMonitorHandler: SkillHandler;
/**
 * Blog-SEO skill.
 * SEO-aware drafting with Yoast-style scoring.
 */
export declare const blogSeoHandler: SkillHandler;
/**
 * Playwright-CLI skill.
 * Wraps the Playwright MCP for browser automation.
 * CLI-only - blocked on Telegram channel.
 */
export declare const playwrightCliHandler: SkillHandler;
//# sourceMappingURL=security.d.ts.map