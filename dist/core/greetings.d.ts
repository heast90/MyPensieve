export type GreetingsConfig = Record<string, string[]>;
/**
 * Load greetings from the greetings.json file.
 * Returns an empty object if the file doesn't exist or is invalid.
 */
export declare function loadGreetings(): GreetingsConfig;
/**
 * Pick a random greeting for the given personality style.
 * Returns null if no greetings are configured for that personality.
 *
 * Replaces {name} with the agent name if provided.
 */
export declare function pickGreeting(personality: string, agentName?: string): string | null;
//# sourceMappingURL=greetings.d.ts.map