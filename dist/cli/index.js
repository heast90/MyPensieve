#!/usr/bin/env node
import "./commands/index.js";
import { captureError, installProcessErrorHandlers } from "../ops/index.js";
import { dispatch } from "./router.js";
import { checkForUpdates } from "./update-check.js";
// ★═══ [扩展] 加载自定义 Provider 插件 ═══★
import { loadCustomProviders } from "../providers/custom-provider-system.js";
import { MYPENSIEVE_DIR } from "../config/paths.js";
import path from "node:path";
async function main() {
    installProcessErrorHandlers();
    // ★═══ [扩展] 启动时自动加载 ~/.mypensieve/providers/ 下的自定义插件 ═══★
    try {
        const count = await loadCustomProviders(path.join(MYPENSIEVE_DIR, "providers"));
        if (count > 0)
            console.log(`[mypensieve] 已加载 ${count} 个自定义 Provider 插件`);
    }
    catch { /* 静默失败 */ }
    // Fire-and-forget update check (non-blocking, 3s timeout, 24h cache)
    checkForUpdates().catch(() => { });
    try {
        await dispatch(process.argv.slice(2));
    }
    catch (err) {
        const e = err instanceof Error ? err : new Error(String(err));
        captureError({
            severity: "critical",
            errorType: "cli_dispatch",
            errorSrc: "cli:main",
            message: e.message,
            stack: e.stack,
            context: { argv: process.argv.slice(2) },
        });
        console.error("Fatal error:", e.message);
        process.exitCode = 1;
    }
}
main();
//# sourceMappingURL=index.js.map