import type { AgentTool } from "@mariozechner/pi-agent-core";
declare const savePersonaSchema: import("@sinclair/typebox").TObject<{
    name: import("@sinclair/typebox").TString;
    identity_prompt: import("@sinclair/typebox").TString;
}>;
export declare const savePersonaTool: AgentTool<typeof savePersonaSchema>;
export {};
//# sourceMappingURL=persona-tool.d.ts.map