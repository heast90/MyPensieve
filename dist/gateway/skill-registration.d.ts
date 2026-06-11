import type { RoutingRule, RoutingTable } from "./routing-schema.js";
import { type VerbName } from "./verbs.js";
export interface SkillRegistration {
    skillName: string;
    verb: VerbName;
    priority: number;
    match?: RoutingRule["match"];
}
/**
 * Scan a skills directory for SKILL.md files with mypensieve_exposes_via frontmatter.
 * Returns registrations that should be added to the verb routing tables.
 */
export declare function scanSkillsForRegistration(skillsDir: string): SkillRegistration[];
/**
 * Apply skill registrations to routing tables.
 * Adds each registered skill as a routing rule under its declared verb.
 */
export declare function applySkillRegistrations(tables: Map<VerbName, RoutingTable>, registrations: SkillRegistration[]): void;
//# sourceMappingURL=skill-registration.d.ts.map