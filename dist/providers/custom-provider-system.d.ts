import type { ModelRegistry } from "@mariozechner/pi-coding-agent";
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
}) => Promise<{
    ok: boolean;
    text: string;
    error?: string;
}>;
/** CompleteFn 工厂：接收 API Key 返回 CompleteFn */
export type CompleteFnFactory = (apiKey: string) => CompleteFn;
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
export declare function registerCustomProvider(name: string, fn: RegisterProviderFn): void;
/**
 * 注册自定义 CompleteFn（供记忆提取器使用）
 * @param provider Provider 名称（必须与 registerCustomProvider 一致）
 * @param factory  接收 API Key 返回 CompleteFn 的工厂函数
 */
export declare function registerCustomCompleteFn(provider: string, factory: CompleteFnFactory): void;
/** 获取所有支持的 Provider 列表（内置 + 自定义） */
export declare function getSupportedProviders(builtinProviders: readonly string[]): string[];
/** 检查 Provider 是否被支持（内置或自定义） */
export declare function isProviderSupported(name: string, builtinProviders: readonly string[]): boolean;
/**
 * 注册 Provider（支持内置和自定义）
 * 先查内置注册表，再查自定义注册表
 * @returns true=找到并注册成功, false=未找到该 provider
 */
export declare function registerProviderWithModels(name: string, builtinRegistrars: Record<string, RegisterProviderFn>, registry: ModelRegistry, modelIds: string[], apiKey: string): boolean;
/**
 * 构建 CompleteFn（支持内置和自定义）
 * @returns CompleteFn | null（null 表示未找到对应 provider）
 */
export declare function buildCompleteFnWithFallback(provider: string, builtinBuildFn: (provider: string) => CompleteFn | null, apiKeyReader: (provider: string) => string): CompleteFn | null;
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
export declare function loadCustomProviders(providersDir: string): Promise<number>;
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
export declare function registerCustomProvidersFromConfig(entries: CustomProviderConfigEntry[]): number;
//# sourceMappingURL=custom-provider-system.d.ts.map