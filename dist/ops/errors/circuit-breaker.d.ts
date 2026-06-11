import type { CircuitBreakerState } from "./types.js";
/**
 * Circuit breaker implementation.
 * States: closed (normal) -> open (failing, fast-fail) -> half-open (testing) -> closed
 */
export declare class CircuitBreaker {
    private state;
    private readonly failureThreshold;
    constructor(name: string, options?: {
        cooldownMs?: number;
        failureThreshold?: number;
    });
    /** Check if a call should be allowed through */
    canExecute(): boolean;
    /** Record a successful call */
    recordSuccess(): void;
    /** Record a failed call */
    recordFailure(): void;
    /** Get current state (for healthcheck/reporting) */
    getState(): Readonly<CircuitBreakerState>;
    /** Force reset to closed (for recovery commands) */
    reset(): void;
}
/**
 * Registry of circuit breakers by name.
 * Used by healthcheck and recovery commands.
 */
export declare class CircuitBreakerRegistry {
    private breakers;
    get(name: string, options?: {
        cooldownMs?: number;
        failureThreshold?: number;
    }): CircuitBreaker;
    /** Get all breakers (for healthcheck) */
    getAll(): Array<{
        name: string;
        state: CircuitBreakerState;
    }>;
    /** Get all open breakers (for doctor warnings) */
    getOpen(): Array<{
        name: string;
        state: CircuitBreakerState;
    }>;
    /** Reset a specific breaker by name */
    resetByName(name: string): boolean;
}
//# sourceMappingURL=circuit-breaker.d.ts.map