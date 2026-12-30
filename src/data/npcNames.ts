/**
 * Procedural NPC name generator.
 * Ported from `npcforge/nscnames.php` (original: House of Random).
 */

import { Genre, NpcName } from "../types";
import { pick } from "../util/random";

interface LastNamePool {
	adjectives: readonly string[];
	nouns: readonly string[];
}

interface GenreNamePool {
	male: readonly string[];
	female: readonly string[];
	lastNames: LastNamePool;
}

const NAME_POOLS: Record<Genre, GenreNamePool> = {
	fantasy: {
		male: [
			"Ar", "Thar", "Gor", "Bal", "Dro", "Lor", "Rhan", "Kald", "Vorn", "Tor",
			"Nir", "Kael", "Rorn", "Dorn", "Virk", "Laz", "Ron", "Ber", "Mal", "Fin",
			"Dain", "Gal", "Ivar", "Bram", "Wald", "Loth", "Varek", "Odin", "Rurik", "Vell",
			"Harn", "Rok", "Kron", "Vik", "Torak", "Drak", "Jor", "Karn", "Thorn", "Grim",
			"Borin", "Val", "Eron", "Farl", "Jarek", "Loran", "Davor", "Korr", "Var", "Marek",
			"Varth",
		],
		female: [
			"Ara", "Lea", "Dira", "Vira", "Seri", "Lira", "Nyra", "Tira", "Mira", "Sylva",
			"Elia", "Eira", "Thira", "Vaela", "Kara", "Vela", "Jana", "Elin", "Irma", "Fira",
			"Thessa", "Alina", "Runa", "Zira", "Lira", "Dina", "Tessa", "Nira", "Selia", "Raela",
			"Mara", "Zara", "Lilith", "Nora", "Vala", "Rhea", "Sira", "Yva", "Tera", "Aera",
			"Bera", "Vera", "Lana", "Della", "Freya", "Thira", "Fara", "Maera",
		],
		lastNames: {
			adjectives: [
				"Iron", "Silver", "Dark", "Storm", "Fire", "Light", "Moon", "Sky", "Red", "Black",
				"Golden", "Crystal", "Storm", "Wild", "Shadow", "Bright", "Steel", "Azure", "Elder", "Raging",
				"Frozen", "Cobalt", "Frost", "Silent", "Swift", "Noble", "Heavy", "Glowing", "Ancient", "Majestic",
			],
			nouns: [
				"foot", "blade", "rider", "shadow", "star", "hunter", "storm", "heart", "fang", "claw",
				"wind", "shield", "flame", "wolf", "song", "flame", "fang", "skull", "song", "eye",
				"branch", "bane", "fang", "gale", "heart", "strike", "claw", "fire",
			],
		},
	},
	scifi: {
		male: [
			"Xa", "Zar", "Jin", "Kai", "Lex", "Rael", "Zan", "Oris", "Korr", "Xion",
			"Yren", "Dar", "Zahl", "Elon", "Roc", "Talon", "Grif", "Vyx", "Xan", "Zal",
			"Brax", "Fyn", "Rian", "Lenn", "Cory", "Aen", "Ryker", "Jerr", "Jace", "Hax",
			"Vorn", "Kail", "Drax", "Zyro", "Xen", "Kyr", "Tarek", "Sorin", "Ryze", "Vael",
			"Jarek", "Thal", "Zyren", "Kaelor", "Oryn", "Vash", "Xylo", "Zephyr", "Rovik", "Dray",
		],
		female: [
			"Nyx", "Lira", "Zara", "Mira", "Kara", "Tess", "Kira", "Vira", "Ryn", "Vega",
			"Luna", "Sera", "Quinn", "Zora", "Juno", "Vira", "Astra", "Lysa", "Cira", "Feyra",
			"Mira", "Kael", "Sylva", "Nira", "Elara", "Vila", "Tessa", "Kira", "Sia", "Zyra",
			"Xyla", "Nova", "Soryn", "Nyssa", "Ryla", "Thyra", "Eluna", "Vaela", "Seris", "Olyra",
			"Veyna", "Liora", "Xyra", "Celis", "Myra",
		],
		lastNames: {
			adjectives: [
				"Nova", "Quantum", "Solar", "Neon", "Vortex", "Stellar", "Cosmic", "Neptune", "Lunar", "Titan",
				"Galactic", "Hyper", "Dark", "Pulse", "Gravity", "Ion", "Flux", "Quantum", "Temporal", "Hypernova",
			],
			nouns: [
				"drift", "pulse", "star", "flare", "shift", "strider", "blaze", "stream", "core", "node",
				"crash", "flux", "matrix", "engine", "sky", "cluster", "field", "zone", "bot", "sentinel",
			],
		},
	},
	cyberpunk: {
		male: [
			"Max", "Rex", "Vex", "Nox", "Blade", "Jax", "Jett", "Zane", "Rogue", "Vorn",
			"Tyro", "Brax", "Kade", "Rayn", "Axel", "Kron", "Jyn", "Zarek", "Milo", "Kai",
			"Dex", "Jet", "Rage", "Quinn", "Hax", "Fenn", "Vik", "Nyx", "Zero", "Ryze",
			"Talon", "Zypher", "Flux", "Ryker", "Xen", "Shade", "Dash", "Laz", "Cipher", "Cade",
		],
		female: [
			"Sable", "Echo", "Nyx", "Vega", "Lux", "Raine", "Sky", "Zara", "Onyx", "Mira",
			"Siri", "Nova", "Ivy", "Lexa", "Skye", "Zyn", "Kai", "Zora", "Vee", "Cira",
			"Fay", "Reyna", "Alix", "Kira", "Elys", "Mika", "Siri", "Anya", "Nova", "Xyla",
			"Astra", "Jinx", "Tess", "Lyria", "Neon", "Selis", "Vesper", "Kali", "Sera", "Luna",
		],
		lastNames: {
			adjectives: [
				"Chrome", "Neon", "Byte", "Pixel", "Cyber", "Steel", "Shock", "Laser", "Hyper", "Tech",
				"Void", "Digital", "Rogue", "Ghost", "Neural", "Pixel", "Steel", "Static", "Dark", "Electric",
			],
			nouns: [
				"head", "blade", "hack", "pulse", "grid", "shock", "coil", "drone", "stream", "neon",
				"byte", "chain", "link", "wave", "rider", "shift", "hunter", "node", "forge", "signal",
			],
		},
	},
};

const FANTASY_CITY_PARTS: readonly string[] = [
	"Thar", "Gon", "Dor", "Khal", "Vorn", "Tyria", "Ral", "Nir", "Kald", "Veris",
	"Aran", "Erynd", "Dral", "Felth", "Vast", "Nol", "Riv", "Kel", "Gond", "Dren",
	"Veld", "Norin", "Khalir", "Murn", "Zath", "Lothar", "Vrek", "Mirath", "Aslar", "Elian",
];

function buildLastName(pool: LastNamePool, genre: Genre): string {
	const adjective = pick(pool.adjectives);
	// Not the same word twice, as in "Stormstorm".
	const noun = pick(pool.nouns.filter((word) => word !== adjective.toLowerCase()));
	if (genre === "fantasy") {
		const parts = FANTASY_CITY_PARTS;
		const start = pick(parts);
		const cityName = start + pick(parts.filter((part) => part !== start)).toLowerCase();
		return `${adjective}${noun} of ${cityName}`;
	}
	return `${adjective}${noun}`;
}

/** Generate a male/female first name plus surname for the given genre. */
export function generateNames(genre: Genre): NpcName {
	const pool = NAME_POOLS[genre] ?? NAME_POOLS.fantasy;
	return {
		male: pick(pool.male),
		female: pick(pool.female),
		lastname: buildLastName(pool.lastNames, genre),
	};
}
