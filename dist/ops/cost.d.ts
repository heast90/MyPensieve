export interface CostEntry {
    timestamp: string;
    provider: string;
    model: string;
    tier: string;
    input_tokens: number;
    output_tokens: number;
    estimated_cost_usd: number;
    verb?: string;
    tool_call_id?: string;
}
export interface DailyCostSummary {
    date: string;
    total_cost_usd: number;
    by_provider: Record<string, number>;
    by_tier: Record<string, number>;
    total_input_tokens: number;
    total_output_tokens: number;
}
/**
 * Log a cost entry for a tool call.
 */
export declare function logCost(entry: CostEntry): void;
/**
 * Read today's cost summary.
 */
export declare function readDailyCost(date?: string): DailyCostSummary | null;
//# sourceMappingURL=cost.d.ts.map