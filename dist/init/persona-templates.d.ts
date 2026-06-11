/** Marker string embedded in the template - used to detect "not yet personalized" */
export declare const PERSONA_TEMPLATE_MARKER = "<!-- TEMPLATE: awaiting operator personalization -->";
/**
 * Write the base agent persona template.
 * Only writes if the file doesn't already exist (preserves operator edits).
 */
export declare function writePersonaTemplate(): {
    written: boolean;
    path: string;
};
/**
 * Check if the agent.md file is still just the template (not personalized).
 */
export declare function isPersonaTemplate(): boolean;
/**
 * Write a real persona to the agent.md file (replaces the template).
 */
export declare function writePersonaFile(name: string, identityPrompt: string): void;
/**
 * Write the operator persona template.
 * Populates name and timezone from config if available.
 * Only writes if file doesn't exist (preserves edits).
 */
export declare function writeOperatorTemplate(opts?: {
    name?: string;
    timezone?: string;
}): {
    written: boolean;
    path: string;
};
/**
 * Check if the operator.md file is still just the template.
 */
export declare function isOperatorTemplate(): boolean;
/**
 * Update the operator persona file (replaces template or existing content).
 */
export declare function writeOperatorFile(sections: {
    name: string;
    role?: string;
    preferences?: string;
    context?: string;
}): void;
/**
 * Write council agent persona templates.
 * Creates ~/.mypensieve/persona/{agent-name}.md for each council agent.
 * Only writes if the file doesn't already exist (preserves operator edits).
 *
 * Returns the list of files written.
 */
export declare function writeCouncilPersonaTemplates(): {
    written: string[];
    skipped: string[];
};
/**
 * Write the default greetings.json template.
 * Only writes if the file doesn't exist (preserves operator edits).
 */
export declare function writeGreetingsTemplate(): {
    written: boolean;
    path: string;
};
//# sourceMappingURL=persona-templates.d.ts.map