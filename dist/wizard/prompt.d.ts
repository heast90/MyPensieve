/**
 * Prompt the user for text input.
 */
export declare function ask(question: string, defaultValue?: string): Promise<string>;
/**
 * Prompt the user for a yes/no choice.
 */
export declare function confirm(question: string, defaultYes?: boolean): Promise<boolean>;
/**
 * Prompt the user to pick from a list of options (radio/single-select).
 */
export declare function choose(question: string, options: string[], defaultIndex?: number): Promise<string>;
/**
 * Prompt the user to pick multiple items from a list (checkbox/multi-select).
 * Returns the selected values.
 */
export declare function multiselect(question: string, options: Array<{
    value: string;
    label: string;
    hint?: string;
}>, required?: boolean): Promise<string[]>;
/**
 * Show a spinner while an async operation runs.
 */
export declare function spin<T>(message: string, fn: () => Promise<T>): Promise<T>;
/**
 * Print an intro banner.
 */
export declare function intro(title: string): void;
/**
 * Print an outro banner.
 */
export declare function outro(message: string): void;
/**
 * Log a note (boxed message).
 */
export declare function note(message: string, title?: string): void;
/**
 * Close the prompt interface. No-op for clack (no readline to close).
 */
export declare function closePrompt(): void;
//# sourceMappingURL=prompt.d.ts.map