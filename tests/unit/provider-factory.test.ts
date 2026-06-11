import { describe, expect, it, vi } from "vitest";
import {
	SUPPORTED_PROVIDERS,
	// ★═══ [扩展] 新增的导出 ═══★
	getSupportedProviders,
	isProviderSupported,
	registerCustomProvider,
	registerProviderByName,
	registerProviderWithModels,
} from "../../src/providers/factory.js";

// Mock ModelRegistry - minimal interface matching Pi's registerProvider
function createMockRegistry() {
	const calls: Array<{ name: string; config: unknown }> = [];
	return {
		registerProvider(name: string, config: unknown) {
			calls.push({ name, config });
		},
		find(_provider: string, _modelId: string) {
			return null;
		},
		calls,
	};
}

// ★═══ [扩展] 每个 it 块执行后清理自定义注册表，避免测试间互相影响 ═══★
// 注意：由于 customRegistrars 是模块内部变量，这里通过 registerCustomProvider
// 注册的 provider 会被后续测试继承。实际运行时无此问题，因为只加载一次。

describe("Provider factory", () => {
	describe("SUPPORTED_PROVIDERS", () => {
		it("includes ollama, anthropic, openrouter, openai", () => {
			expect(SUPPORTED_PROVIDERS).toContain("ollama");
			expect(SUPPORTED_PROVIDERS).toContain("anthropic");
			expect(SUPPORTED_PROVIDERS).toContain("openrouter");
			expect(SUPPORTED_PROVIDERS).toContain("openai");
		});
	});

	describe("isProviderSupported", () => {
		it("returns true for supported providers", () => {
			expect(isProviderSupported("ollama")).toBe(true);
			expect(isProviderSupported("anthropic")).toBe(true);
			expect(isProviderSupported("openrouter")).toBe(true);
			expect(isProviderSupported("openai")).toBe(true);
		});

		it("returns false for unknown providers", () => {
			expect(isProviderSupported("deepseek")).toBe(false);
			expect(isProviderSupported("")).toBe(false);
			expect(isProviderSupported("Ollama")).toBe(false);
		});

		// ★═══ [扩展] 测试自定义 provider ═══★
		it("returns true for registered custom provider", () => {
			const customFn = vi.fn();
			registerCustomProvider("my-custom", customFn);
			expect(isProviderSupported("my-custom")).toBe(true);
		});
	});

	describe("registerProviderByName", () => {
		it("dispatches ollama registration", () => {
			const registry = createMockRegistry();
			// Ollama registration calls registry.registerProvider internally
			registerProviderByName("ollama", registry as any, "nemotron-3-super:cloud", "");
			expect(registry.calls.length).toBe(1);
			expect(registry.calls[0].name).toBe("ollama");
		});

		it("throws for unknown provider", () => {
			const registry = createMockRegistry();
			expect(() => registerProviderByName("deepseek", registry as any, "model", "key")).toThrow(
				"Unknown provider 'deepseek'",
			);
		});

		it("error message lists supported providers", () => {
			const registry = createMockRegistry();
			expect(() => registerProviderByName("nope", registry as any, "m", "k")).toThrow(
				"ollama, anthropic, openrouter, openai",
			);
		});

		// ★═══ [扩展] 测试自定义 provider 的调度 ═══★
		it("dispatches custom provider registration", () => {
			const registry = createMockRegistry();
			const customFn = vi.fn();

			registerCustomProvider("deepseek", customFn);
			registerProviderByName("deepseek", registry as any, "deepseek-chat", "sk-test");

			expect(customFn).toHaveBeenCalledWith({
				registry,
				modelIds: ["deepseek-chat"],
				apiKey: "sk-test",
			});
		});
	});

	describe("registerProviderWithModels", () => {
		it("registers multiple ollama models", () => {
			const registry = createMockRegistry();
			registerProviderWithModels("ollama", registry as any, ["model-a", "model-b"], "");
			// Ollama batched registers all models in one call
			expect(registry.calls.length).toBe(1);
			expect(registry.calls[0].name).toBe("ollama");
			const config = registry.calls[0].config as { models: Array<{ id: string }> };
			expect(config.models.length).toBe(2);
			expect(config.models[0].id).toBe("model-a");
			expect(config.models[1].id).toBe("model-b");
		});

		it("throws for unknown provider", () => {
			const registry = createMockRegistry();
			expect(() => registerProviderWithModels("badprovider", registry as any, ["m"], "k")).toThrow(
				"Unknown provider",
			);
		});

		// ★═══ [扩展] 测试自定义 provider 批量注册 ═══★
		it("registers multiple models for custom provider", () => {
			const registry = createMockRegistry();
			const customFn = vi.fn();

			registerCustomProvider("multi-model", customFn);
			registerProviderWithModels("multi-model", registry as any, ["m1", "m2"], "key");

			expect(customFn).toHaveBeenCalledWith({
				registry,
				modelIds: ["m1", "m2"],
				apiKey: "key",
			});
		});
	});

	// ★═══ [扩展] 新增测试套件 ═══★
	describe("getSupportedProviders", () => {
		it("returns built-in providers by default", () => {
			const providers = getSupportedProviders();
			expect(providers).toContain("ollama");
			expect(providers).toContain("anthropic");
			expect(providers).toContain("openrouter");
			expect(providers).toContain("openai");
		});

		it("includes custom providers after registration", () => {
			const customFn = vi.fn();
			registerCustomProvider("test-provider", customFn);
			const providers = getSupportedProviders();
			expect(providers).toContain("test-provider");
		});
	});

	describe("registerCustomProvider", () => {
		it("throws when registering a duplicate provider", () => {
			const fn = vi.fn();
			// 注意：provider 名可能在之前测试已注册，这里验证重复注册逻辑
			expect(() => registerCustomProvider("ollama", fn)).toThrow("已注册");
		});
	});
});
