/**
 * Shared random helpers used by every generator.
 *
 * `includes/text.php` of the website contains the same helpers, so both produce
 * the same kind of results.
 */

/** Pick a random element from a non-empty array. */
export function pick<T>(arr: readonly T[]): T {
	return arr[Math.floor(Math.random() * arr.length)];
}

/** Random integer in the inclusive range [min, max]. */
export function randomInt(min: number, max: number): number {
	return min + Math.floor(Math.random() * (max - min + 1));
}

/** True with probability `p` (0..1). */
export function chance(p: number): boolean {
	return Math.random() < p;
}

/** Conditions that keep unsuitable combinations apart. */
export interface Rules {
	/** All of these tags must apply. */
	need?: readonly string[];
	/** None of these tags may apply. */
	not?: readonly string[];
	/** Tags that apply once this entry was chosen. */
	tags?: readonly string[];
	/** How often the entry counts, 1 by default. */
	weight?: number;
}

export type Entry = string | ({ text: string } & Rules);

/** Pick a random entry whose conditions fit the given tags. */
export function pickFitting<T extends string | Rules>(list: readonly T[], tags: readonly string[]): T {
	const fitting: T[] = [];
	for (const entry of list) {
		const rules: Rules = typeof entry === "string" ? {} : entry;
		if ((rules.need ?? []).every((tag) => tags.includes(tag)) && !(rules.not ?? []).some((tag) => tags.includes(tag))) {
			for (let i = 0; i < (rules.weight ?? 1); i++) {
				fitting.push(entry);
			}
		}
	}
	return pick(fitting.length > 0 ? fitting : list);
}

/** Pick a fitting entry and return only its text. */
export function pickText(list: readonly Entry[], tags: readonly string[]): string {
	const entry = pickFitting(list, tags);
	return typeof entry === "string" ? entry : entry.text;
}

/**
 * Fill `{key}` placeholders from a lookup map.
 * Unknown placeholders are left untouched.
 */
export function fillTemplate(template: string, vars: Record<string, string>): string {
	return template.replace(/\{(\w+)\}/g, (match, key: string) =>
		Object.prototype.hasOwnProperty.call(vars, key) ? vars[key] : match
	);
}

/** Correct "a"/"an", merge "the The" and capitalize the start of every sentence. */
export function tidyText(text: string): string {
	return text
		.replace(/\b(a) (?=[aeiou])(?!uni|us[eu]|eu|one|once)/gi, "$1n ")
		.replace(/\b(the|local) The /gi, "$1 ")
		.replace(/(^|[.!?] )([a-z])/g, (_match, before: string, letter: string) => before + letter.toUpperCase());
}
