export interface CommandHandler {
    name: string;
    description: string;
    usage: string;
    run: (args: string[]) => Promise<void>;
}
export declare function registerCommand(handler: CommandHandler): void;
export declare function getCommand(name: string): CommandHandler | undefined;
export declare function getAllCommands(): CommandHandler[];
/**
 * Parse argv and dispatch to the correct command handler.
 * argv is process.argv.slice(2) - i.e. just the command and its args.
 */
export declare function dispatch(argv: string[]): Promise<void>;
//# sourceMappingURL=router.d.ts.map