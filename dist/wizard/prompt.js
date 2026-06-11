/**
 * Wizard prompt layer - wraps @clack/prompts for the init wizard.
 *
 * Exports the same API as the old readline-based prompt.ts (ask, confirm,
 * choose, closePrompt) plus new prompt types (multiselect, spin).
 * This lets existing steps work unchanged while new steps use richer UI.
 */
import * as clack from "@clack/prompts";
/**
 * Prompt the user for text input.
 */
export async function ask(question, defaultValue) {
    const result = await clack.text({
        message: question,
        placeholder: defaultValue ?? "",
        defaultValue: defaultValue ?? "",
    });
    if (clack.isCancel(result)) {
        clack.cancel("Wizard cancelled.");
        process.exit(0);
    }
    return result.trim() || defaultValue || "";
}
/**
 * Prompt the user for a yes/no choice.
 */
export async function confirm(question, defaultYes = true) {
    const result = await clack.confirm({
        message: question,
        initialValue: defaultYes,
    });
    if (clack.isCancel(result)) {
        clack.cancel("Wizard cancelled.");
        process.exit(0);
    }
    return result;
}
/**
 * Prompt the user to pick from a list of options (radio/single-select).
 */
export async function choose(question, options, defaultIndex = 0) {
    const result = await clack.select({
        message: question,
        options: options.map((label, i) => ({
            value: label,
            label,
            hint: i === defaultIndex ? "default" : undefined,
        })),
        initialValue: options[defaultIndex],
    });
    if (clack.isCancel(result)) {
        clack.cancel("Wizard cancelled.");
        process.exit(0);
    }
    return result;
}
/**
 * Prompt the user to pick multiple items from a list (checkbox/multi-select).
 * Returns the selected values.
 */
export async function multiselect(question, options, required = false) {
    const result = await clack.multiselect({
        message: question,
        options,
        required,
    });
    if (clack.isCancel(result)) {
        clack.cancel("Wizard cancelled.");
        process.exit(0);
    }
    return result;
}
/**
 * Show a spinner while an async operation runs.
 */
export async function spin(message, fn) {
    const s = clack.spinner();
    s.start(message);
    try {
        const result = await fn();
        s.stop(message);
        return result;
    }
    catch (err) {
        s.stop("Failed");
        throw err;
    }
}
/**
 * Print an intro banner.
 */
export function intro(title) {
    clack.intro(title);
}
/**
 * Print an outro banner.
 */
export function outro(message) {
    clack.outro(message);
}
/**
 * Log a note (boxed message).
 */
export function note(message, title) {
    clack.note(message, title);
}
/**
 * Close the prompt interface. No-op for clack (no readline to close).
 */
export function closePrompt() {
    // clack handles cleanup internally - no manual close needed
}
//# sourceMappingURL=prompt.js.map