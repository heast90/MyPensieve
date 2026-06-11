export interface WizardStep {
    name: string;
    description: string;
    run: (state: WizardState) => Promise<void>;
}
export interface WizardState {
    /** Accumulated config being built */
    config: Record<string, unknown>;
    /** Whether the wizard is in interactive mode */
    interactive: boolean;
    /** Completed step indices */
    completedSteps: number[];
}
export interface WizardProgress {
    completedSteps: number[];
    state: Record<string, unknown>;
    lastUpdated: string;
}
/**
 * Read wizard progress for resumability.
 */
export declare function readProgress(): WizardProgress | null;
/**
 * Save wizard progress after each step.
 */
export declare function saveProgress(progress: WizardProgress): void;
/**
 * Clear wizard progress (for restart).
 */
export declare function clearProgress(): void;
/**
 * Run the wizard, optionally resuming from a previous attempt.
 */
export declare function runWizard(steps: WizardStep[], opts?: {
    restart?: boolean;
}): Promise<WizardState>;
//# sourceMappingURL=framework.d.ts.map