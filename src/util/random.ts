/**
 * Shared random helpers used by every generator.
 *
 * These mirror the behaviour of the helpers in the original PHP web app
 * (`array_rand`, `vsprintf`, the tavern a/an fixer, etc.) so the generated
 * content stays faithful to the web version.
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

/**
 * Fill `{key}` placeholders from a lookup map.
 * Unknown placeholders are left untouched.
 */
export function fillTemplate(template: string, vars: Record<string, string>): string {
	return template.replace(/\{(\w+)\}/g, (match, key: string) =>
		Object.prototype.hasOwnProperty.call(vars, key) ? vars[key] : match
	);
}

/**
 * PHP-style `%s` substitution driven by an ordered list of category keys.
 * Equivalent to the original `doRandomStuff()` helper.
 */
export function fillSprintf(
	template: string,
	keys: readonly string[],
	lists: Record<string, readonly string[]>
): string {
	let index = 0;
	return template.replace(/%s/g, () => {
		const key = keys[index++];
		const list = lists[key];
		return list && list.length ? pick(list) : `[${key}]`;
	});
}

/** Shuffle a copy of an array (Fisher–Yates). */
export function shuffle<T>(arr: readonly T[]): T[] {
	const out = arr.slice();
	for (let i = out.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[out[i], out[j]] = [out[j], out[i]];
	}
	return out;
}

const VOWELS = new Set(["a", "e", "i", "o", "u"]);

/** Return the correct indefinite article ("a" / "an") for a word. */
export function indefiniteArticle(word: string): string {
	const first = word.trim().charAt(0).toLowerCase();
	return VOWELS.has(first) ? "an" : "a";
}

/** Capitalise the first character of a string. */
export function capitalize(text: string): string {
	return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Fix the first `a %s` / `A %s` in a template so the article matches the
 * replacement word (e.g. "a %s" → "an enchanted mirror").
 *
 * Mirrors the `preg_match` + `substr_replace` logic in the PHP Tavern Builder.
 * `words` must be aligned with the order of `%s` placeholders in `template`.
 */
export function fixFirstArticle(template: string, words: readonly string[]): string {
	const match = /\b(a|A)\s+%s/.exec(template);
	if (!match || match.index === undefined) {
		return template;
	}
	const before = template.slice(0, match.index);
	const keyIndex = (before.match(/%s/g) || []).length;
	const word = words[keyIndex];
	if (word === undefined) {
		return template;
	}
	const article = indefiniteArticle(word);
	const replacement = match[1] === "A" ? capitalize(article) : article;
	return template.slice(0, match.index) + replacement + template.slice(match.index + 1);
}

/** Correct "a"/"an", merge "the The" and capitalize the start of every sentence. */
export function tidyText(text: string): string {
	return text
		.replace(/\b(a) (?=[aeiou])(?!uni|us[eu]|eu|one|once)/gi, "$1n ")
		.replace(/\b(the|local) The /gi, "$1 ")
		.replace(/(^|[.!?] )([a-z])/g, (_match, before: string, letter: string) => before + letter.toUpperCase());
}
