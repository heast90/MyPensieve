/** Root data directory for MyPensieve */
export declare const MYPENSIEVE_DIR: string;
/** Config file path (read-only, mode 0444) */
export declare const CONFIG_PATH: string;
/** Secrets directory (mode 0700) */
export declare const SECRETS_DIR: string;
/** Subdirectories under ~/.mypensieve/ */
export declare const DIRS: {
    readonly root: string;
    readonly projects: string;
    readonly persona: string;
    readonly logs: string;
    readonly logsErrors: string;
    readonly logsCost: string;
    readonly logsCron: string;
    readonly state: string;
    readonly stateReminders: string;
    readonly sessionMeta: string;
    readonly secrets: string;
    readonly metaSkills: string;
};
/** Agent persona file path */
export declare const AGENT_PERSONA_PATH: string;
/** Operator persona file path */
export declare const OPERATOR_PERSONA_PATH: string;
/** Wizard progress file for resumability */
export declare const INIT_PROGRESS_PATH: string;
/** Pi's directories that we read from (not write to) */
export declare const PI_DIRS: {
    readonly root: string;
    readonly extensions: string;
    readonly mypensieveExtensions: string;
    readonly agents: string;
    readonly skills: string;
    readonly sessions: string;
    readonly auth: string;
};
//# sourceMappingURL=paths.d.ts.map