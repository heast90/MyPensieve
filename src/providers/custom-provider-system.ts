// =============================================================================
// ★★★ [扩展] MyPensieve 自定义 Provider 扩展系统 ★★★
//
// 本文件是【全部新增代码】的载体，原始文件仅通过 import 引用本文件。
// 如需添加新的 Provider 支持，只需修改本文件或在 ~/.mypensieve/providers/
// 目录下放置插件文件即可。
//
// 被修改的原始文件（每个仅加 2-4 行）：
//   - src/providers/factory.ts             (+4 行，搜索 ★═══)
//   - src/providers/complete-factory.ts     (+3 行，搜索 ★═══)
//   - src/cli/index.ts                      (+3 行，搜索 ★═══)
//   - src/channels/cli/start.ts             (+2 行，搜索 ★═══)
//   - src/channels/telegram/start.ts        (+2 行，搜索 ★═══)
// =============================================================================

import fs from "node:fs";
import path from "node:path";
import type { ModelRegistry } from "@mariozechner/pi-coding-agent";

// ============================================================================
// 1. 类型定义
// ============================================================================

/** Provider 注册函数的参数 */
export interface ProviderRegistrationOptions {
	registry: ModelRegistry;
	modelIds: string[];
	apiKey: string;
}

/** Provider 注册函数类型 */
export type RegisterProviderFn = (opts: ProviderRegistrationOptions) => void;

/** 单次补全函数（用于记忆提取器） */
export type CompleteFn = (args: {
	model: string;
	system: string;
	prompt: string;
}) => Promise<{ ok: boolean; text: string; error?: string }>;

/** CompleteFn 工厂：接收 API Key 返回 CompleteFn */
export type CompleteFnFactory = (apiKey: string) => CompleteFn;

// ============================================================================
// 2. 自定义注册表（核心数据结构）
// ============================================================================

/** 自定义 Provider 注册表 */
const customRegistrars = new Map<string, RegisterProviderFn>();

/** 自定义 CompleteFn 注册表 */
const customCompleteFns = new Map<string, CompleteFnFactory>();

// ============================================================================
// 3. 核心 API — 供插件和外部代码调用
// ============================================================================

/**
 * 注册一个自定义 Provider
 * @param name Provider 名称（用于 config 中的 "provider/modelId"）
 * @param fn   注册函数，将模型注册到 Pi 的 ModelRegistry
 *
 * @example
 * registerCustomProvider("deepseek", ({ registry, modelIds, apiKey }) => {
 *   registry.registerProvider("deepseek", {
 *     baseUrl: "https://api.deepseek.com/v1",
 *     apiKey,
 *     api: "openai-completions",
 *     models: modelIds.map(id => ({ id, name: `DeepSeek: ${id}`, ... })),
 *   });
 * });
 */
export function registerCustomProvider(name: string, fn: RegisterProviderFn): void {
	if (customRegistrars.has(name)) {
		throw new Error(`Provider '${name}' 已注册`);
	}
	customRegistrars.set(name, fn);
}

/**
 * 注册自定义 CompleteFn（供记忆提取器使用）
 * @param provider Provider 名称（必须与 registerCustomProvider 一致）
 * @param factory  接收 API Key 返回 CompleteFn 的工厂函数
 */
export function registerCustomCompleteFn(provider: string, factory: CompleteFnFactory): void {
	if (customCompleteFns.has(provider)) {
		throw new Error(`CompleteFn for '${provider}' 已注册`);
	}
	customCompleteFns.set(provider, factory);
}

// ============================================================================
// 4. 查询/调度函数 — 供原始文件的修改点调用
// ============================================================================

/** 获取所有支持的 Provider 列表（内置 + 自定义） */
export function getSupportedProviders(builtinProviders: readonly string[]): string[] {
	return [...builtinProviders, ...customRegistrars.keys()];
}

/** 检查 Provider 是否被支持（内置或自定义） */
export function isProviderSupported(name: string, builtinProviders: readonly string[]): boolean {
	return builtinProviders.includes(name) || customRegistrars.has(name);
}

/**
 * 注册 Provider（支持内置和自定义）
 * 先查内置注册表，再查自定义注册表
 * @returns true=找到并注册成功, false=未找到该 provider
 */
export function registerProviderWithModels(
	name: string,
	builtinRegistrars: Record<string, RegisterProviderFn>,
	registry: ModelRegistry,
	modelIds: string[],
	apiKey: string,
): boolean {
	// 查内置
	const builtinFn = builtinRegistrars[name];
	if (builtinFn) {
		builtinFn({ registry, modelIds, apiKey });
		return true;
	}
	// 查自定义
	const customFn = customRegistrars.get(name);
	if (customFn) {
		customFn({ registry, modelIds, apiKey });
		return true;
	}
	return false; // 未找到
}

/**
 * 构建 CompleteFn（支持内置和自定义）
 * @returns CompleteFn | null（null 表示未找到对应 provider）
 */
export function buildCompleteFnWithFallback(
	provider: string,
	builtinBuildFn: (provider: string) => CompleteFn | null,
	apiKeyReader: (provider: string) => string,
): CompleteFn | null {
	// 先试内置
	const builtinResult = builtinBuildFn(provider);
	if (builtinResult) return builtinResult;

	// 再试自定义
	const factory = customCompleteFns.get(provider);
	if (factory) {
		let apiKey = "";
		try {
			apiKey = apiKeyReader(provider);
		} catch {
			// API Key 文件不存在，传空字符串
		}
		return factory(apiKey);
	}

	return null; // 都不支持
}

// ============================================================================
// 5. 插件加载器 — 从 ~/.mypensieve/providers/ 自动加载
// ============================================================================

/** 插件 API 对象，传递给每个插件的 register 函数 */
export interface CustomProviderAPI {
	/** 注册一个自定义 Provider */
	registerProvider: (name: string, fn: RegisterProviderFn) => void;
	/** 注册一个自定义 CompleteFn（供记忆提取器使用） */
	registerCompleteFn: (provider: string, factory: CompleteFnFactory) => void;
}

/**
 * 从指定目录加载自定义 Provider 插件
 * @param providersDir 插件目录路径（通常是 ~/.mypensieve/providers/）
 * @returns 成功加载的插件数量
 */
export async function loadCustomProviders(providersDir: string): Promise<number> {
	if (!fs.existsSync(providersDir)) return 0;

	let entries: fs.Dirent[];
	try {
		entries = fs.readdirSync(providersDir, { withFileTypes: true });
	} catch {
		return 0;
	}

	const pluginFiles = entries
		.filter(
			(e) =>
				e.isFile() &&
				!e.name.startsWith(".") &&
				(e.name.endsWith(".js") || e.name.endsWith(".mjs")),
		)
		.map((e) => path.join(providersDir, e.name));

	if (pluginFiles.length === 0) return 0;

	let loadedCount = 0;
	for (const filePath of pluginFiles) {
		try {
			const mod = await import(pathToFileURL(filePath));
			if (typeof mod.register !== "function") {
				console.warn(`[mypensieve] 插件 ${path.basename(filePath)} 缺少 register 导出，已跳过`);
				continue;
			}

			const api: CustomProviderAPI = {
				registerProvider: registerCustomProvider,
				registerCompleteFn: registerCustomCompleteFn,
			};

			await mod.register(api);
			loadedCount++;
			console.log(`[mypensieve] 已加载自定义 Provider 插件: ${path.basename(filePath)}`);
		} catch (err) {
			const msg = err instanceof Error ? err.message : String(err);
			console.error(`[mypensieve] 加载插件 ${path.basename(filePath)} 失败: ${msg}`);
		}
	}
	return loadedCount;
}

// ============================================================================
// 6. 从 config.json 自动注册自定义 Provider
// ============================================================================

/** 自定义 Provider 的配置项类型（与 schema 中的 CustomProviderEntry 对应） */
export interface CustomProviderConfigEntry {
	name: string;
	baseUrl: string;
	api?: string;
	models: string[];
	contextWindow?: number;
	maxTokens?: number;
	reasoning?: boolean;
	extraHeaders?: Record<string, string>;
}

/**
 * 从 config.json 的 custom_providers 字段自动注册 Provider。
 *
 * 用户无需编写 JS 插件，只需在 config.json 中添加：
 * ```json
 * {
 *   "custom_providers": [
 *     {
 *       "name": "deepseek",
 *       "baseUrl": "https://api.deepseek.com/v1",
 *       "models": ["deepseek-chat", "deepseek-coder"]
 *     }
 *   ]
 * }
 * ```
 *
 * 系统会自动执行以下操作：
 *   1. 调用 registerCustomProvider 注册 Provider
 *   2. 调用 registerCustomCompleteFn 注册提取器调用
 *
 * @param entries config.json 中的 custom_providers 数组
 * @returns 成功注册的 Provider 数量
 */
export function registerCustomProvidersFromConfig(entries: CustomProviderConfigEntry[]): number {
	let count = 0;

	for (const entry of entries) {
		const { name, baseUrl, contextWindow, maxTokens, reasoning, extraHeaders } = entry;
		const apiType = entry.api ?? "openai-completions";

		if (customRegistrars.has(name)) {
			console.warn(`[mypensieve] Provider '${name}' 已注册，跳过 config 中的配置`);
			continue;
		}

		// 注册 Provider
		registerCustomProvider(name, ({ registry, modelIds, apiKey }) => {
			const modelObjects = modelIds.map((id) => ({
				id,
				name: `${name}: ${id}`,
				api: apiType as "openai-completions",
				reasoning: reasoning ?? false,
				input: ["text"] as ("text" | "image")[],
				cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
				contextWindow: contextWindow ?? 128_000,
				maxTokens: maxTokens ?? 32_768,
			}));

			registry.registerProvider(name, {
				baseUrl,
				apiKey,
				api: apiType,
				models: modelObjects,
			});
		});

		// 注册 CompleteFn（用于记忆提取器）
		registerCustomCompleteFn(name, (apiKey) => async (args) => {
			const controller = new AbortController();
			const timeout = setTimeout(() => controller.abort(), 120_000);

			try {
				const headers: Record<string, string> = {
					"Content-Type": "application/json",
					Authorization: `Bearer ${apiKey}`,
					...(extraHeaders ?? {}),
				};

				const res = await fetch(`${baseUrl.replace(/\/$/, "")}/chat/completions`, {
					method: "POST",
					headers,
					body: JSON.stringify({
						model: args.model,
						messages: [
							{ role: "system", content: args.system },
							{ role: "user", content: args.prompt },
						],
						response_format: { type: "json_object" },
					}),
					signal: controller.signal,
				});

				if (!res.ok) {
					return { ok: false, text: "", error: `HTTP ${res.status} from ${name}` };
				}

				const json = await res.json();
				const text = json.choices?.[0]?.message?.content ?? "";
				return { ok: true, text };
			} catch (err) {
				const msg = err instanceof Error ? err.message : String(err);
				return { ok: false, text: "", error: msg };
			} finally {
				clearTimeout(timeout);
			}
		});

		count++;
		console.log(`[mypensieve] 已从 config 注册自定义 Provider: ${name} → ${baseUrl}`);
	}

	return count;
}

/** 将本地文件路径转为 file:// URL（兼容 Windows） */
function pathToFileURL(filePath: string): string {
	const normalized = filePath.replace(/\\/g, "/");
	return process.platform === "win32"
		? `file:///${normalized.startsWith("/") ? normalized.slice(1) : normalized}`
		: `file://${normalized}`;
}
