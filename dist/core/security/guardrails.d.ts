export interface GuardrailResult {
    allowed: boolean;
    reason?: string;
}
/**
 * Check if a file path is allowed for reading.
 */
export declare function checkReadAccess(filePath: string): GuardrailResult;
/**
 * Check if a file path is allowed for writing.
 */
export declare function checkWriteAccess(filePath: string, cwd: string): GuardrailResult;
/**
 * Check if a bash command is safe to execute.
 */
export declare function checkBashCommand(command: string, cwd: string): GuardrailResult;
//# sourceMappingURL=guardrails.d.ts.map