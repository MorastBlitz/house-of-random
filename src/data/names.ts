/**
 * Building / establishment name generator.
 * Ported from `builder/name.php` (original: House of Random).
 */

import { Genre } from "../types";
import { pick, randomInt } from "../util/random";

const FANTASY_NOUNS: readonly string[] = [
	"Tankard", "Toad", "Wand", "Cup", "Mug", "Rat", "Goblet", "Crow", "Staff", "Sword",
	"Flagon", "Hammer", "Cock", "Spear", "Axe", "Scroll", "Cask", "Chalice", "Blade", "Flask",
	"Purse", "Shield", "Helm", "Lantern", "Ring", "Dagger", "Griffon", "Phoenix", "Rune", "Elixir",
	"Dragon", "Amulet", "Tome", "Orb", "Horn", "Crystal", "Grail", "Potion", "Map", "Cape",
	"Banner", "Mantle", "Galleon", "Brooch", "Cloak", "Quill", "Spire", "Gargoyle", "Chimera", "Cauldron",
	"Medallion", "Lyre", "Scepter", "Trident", "Gauntlet", "Crown", "Saddle", "Bracelet", "Locket", "Pendant",
	"Torq", "Whistle", "Totem", "Grimoire", "Incantation", "Phial", "Sigil", "Sapphire", "Emerald", "Ruby",
	"Opal", "Gemstone", "Mosaic", "Fresco", "Minstrel", "Bard", "Oracle", "Seer", "Enigma", "Basilisk",
	"Manticore", "Wyvern", "Kraken", "Leviathan", "Behemoth", "Ogre", "Troll", "Goblin", "Imp", "Sprite",
	"Nymph", "Satyr", "Centaur", "Pegasus", "Harpy", "Sphinx", "Cyclops", "Hydra", "Wraith", "Specter",
	"Banshee", "Lich", "Revenant", "Golem", "Homunculus", "Mandragora", "Cockatrice", "Hippogriff", "Roc", "Salamander",
	"Will-o-Wisp", "Kelpie", "Selkie", "Barghest", "Hellhound", "Nightmare", "Peryton",
];

const FANTASY_ADJECTIVES: readonly string[] = [
	"Cursed", "Half-full", "Broken", "Cracked", "Lazy", "Enchanted", "Gilded", "Forsaken", "Ancient", "Shadowed",
	"Whispering", "Hallowed", "Forgotten", "Golden", "Mysterious", "Eternal", "Lost", "Doomed", "Sacred", "Infernal",
	"Shimmering", "Haunted", "Fabled", "Mystic", "Runed", "Wicked", "Blighted", "Celestial", "Drunken", "Hollow",
	"Spectral", "Moonlit", "Bloodstained", "Glowing", "Frozen", "Stormbound", "Accursed", "Veiled", "Twilight", "Luminous",
	"Dancing", "Sleeping", "Wailing", "Burning", "Echoing", "Silent", "Weeping", "Fallen", "Shattered", "Obsidian",
	"Emerald", "Sapphire", "Opal", "Ivory", "Ebony", "Silvered", "Bronzed", "Shadowy", "Unholy", "Dreadful",
	"Radiant", "Starlit", "Moonshadowed", "Venomous", "Arcane", "Grim", "Eldritch", "Nether", "Forbidden", "Thunderous",
	"Vengeful", "Sorrowful", "Restless", "Tarnished", "Jaded", "Wyrd", "Ashen", "Verdant", "Gleaming", "Scorched",
	"Petrified", "Sundered", "Corrupted", "Ravenous", "Timeless", "Copper", "Iron", "Jade", "Coral", "Amber",
	"Onyx", "Adamantine", "Mithril", "Primal", "Astral", "Abyssal", "Umbral", "Tenebrous", "Resplendent", "Pestilent",
	"Runic", "Hexed", "Branded", "Chained", "Scarred",
];

const FANTASY_POSSESSORS: readonly string[] = [
	"Wizard", "Trickster", "Knave", "Jester", "King", "Shepherd", "Pirate", "Witch", "Sage", "Sorcerer",
	"Alchemist", "Rogue", "Druid", "Minstrel", "Prophet", "Warlock", "Seer", "Oracle", "Necromancer", "Bard",
	"Knight", "Enchanter", "Crone", "Hunter", "Warden", "Mystic", "Chieftain", "Gladiator", "Champion", "Thief",
	"Assassin", "Monk", "Sellsword", "Scribe", "Templar", "Scholar", "Guardian", "Nomad", "Illusionist", "Conjurer",
	"Runesmith", "Blacksmith", "Healer", "Geomancer", "Soothsayer", "Merchant", "Baron", "Count", "Empress", "Queen",
	"Duchess", "Priest", "Shaman", "Archmage", "Dragonlord", "Wanderer", "Outlaw", "Invoker", "Revenant", "Stormcaller",
	"Spellblade", "Wayfarer", "Sentinel", "Highwayman", "Graverobber", "Executioner", "Inquisitor", "Cardinal", "Pontiff", "Hierophant",
	"Augur", "Haruspex", "Runecaster", "Spellbinder", "Dreadlord", "Beastmaster", "Fleshcrafter", "Puppeteer", "Poisoner", "Saboteur",
	"Infiltrator", "Marauder", "Corsair", "Buccaneer", "Privateer", "Smuggler", "Fence", "Charlatan", "Mountebank", "Mummer",
	"Jongleur", "Troubadour", "Herald", "Emissary", "Vizier", "Regent", "Usurper", "Pretender", "Exile", "Hermit",
	"Anchorite", "Cenobite", "Flagellant", "Penitent", "Martyr", "Zealot", "Fanatic",
];

const SCIFI_PREFIXES: readonly string[] = [
	"Galactic", "Cosmic", "Star", "Nebula", "Solar", "Quantum", "Interstellar", "Orbit", "Celestial", "Lunar",
	"Eclipse", "Stellar", "Infinite", "Exo", "Ultra", "Hyper", "Nova", "Astro", "Void", "Neon",
	"Plasma", "Gravity", "Pulsar", "Singularity", "Dark Matter", "Event Horizon", "Wormhole", "Antimatter", "Horizon", "Warp",
	"Black Hole", "Xeno", "Chrono", "Metaverse", "Parallax", "Supernova", "Photon", "Plutonian", "Fusion", "Omicron",
	"Hyperion", "Zenith", "Ether", "Subspace", "Neutrino", "Omega", "Alpha Centauri", "Andromeda", "Hypergate", "Cosmologic",
	"Astrometric", "Neural", "Solaris", "Helios", "Exoplanet", "Lightwave", "Tachyon", "Graviton", "Quasar", "Magnetar",
	"Nebulon", "Protean", "Cryonic", "Bionic", "Terran", "Martian", "Jovian", "Venusian", "Mercurian", "Titan",
	"Europa", "Io", "Callisto", "Ganymede", "Triton", "Ceres", "Eris", "Pluto", "Charon", "Kepler",
	"Hubble", "Hawking", "Sagan", "Tyson", "Dyson", "Cygnus", "Lyra", "Orion", "Draco", "Pegasus",
	"Phoenix", "Hydra", "Corvus", "Aquila", "Vega", "Rigel", "Betelgeuse", "Sirius", "Canopus", "Arcturus",
	"Polaris", "Altair", "Capella", "Procyon", "Spica", "Regulus", "Aldebaran", "Antares", "Fomalhaut", "Oberon",
	"Titania", "Miranda",
];

const SCIFI_MIDDLES: readonly string[] = [
	"Hub", "Station", "Portal", "Outpost", "Base", "Dock", "Exchange", "Nexus", "Sphere", "Matrix",
	"Sector", "Grid", "Dome", "Core", "Bastion", "Command", "Citadel", "Relay", "Cluster", "Array",
	"Beacon", "Stronghold", "Forge", "Garrison", "Observatory", "Arch", "Superstructure", "Complex", "Metropolis", "Laboratory",
	"Module", "Hyperloop", "Overwatch", "Drift", "Sanctum", "Spire", "Chamber", "Conduit", "Vault", "Consortium",
	"Depot", "Foundation", "Hypercore", "Fortress", "Barracks", "Bridge", "Monument", "Accelerator", "Terraformer", "Gateway",
	"Labyrinth", "Harmonic Hub", "Substation", "Transmitter", "Expanse", "Data Core", "Singularity Nexus", "Relay Hub", "Colony", "Enclave",
	"Crucible", "Nursery", "Shipyard", "Drydock", "Anchor", "Platform", "Ringworld", "Dyson Sphere", "Arc", "Arcology",
	"Hive", "Warren", "Habitat", "Biosphere", "Terraforming Plant", "Mining Rig", "Refinery", "Foundry", "Assembly", "Deep Space Array",
	"Listening Post", "Jump Gate", "Elevator", "Skyhook", "Lagrange Point", "Waystation", "Frontier", "Perimeter", "Holding", "Resonator",
	"Capacitor", "Collector", "Emitter", "Processor", "Synthesizer", "Incubator", "Stasis Pod", "Cryo Vault", "Medbay", "Astrogation Deck",
];

const SCIFI_SUFFIXES: readonly string[] = [
	"", "", "", "", "", "", "", "", "", "",
	" 7", " Prime", " X", " Alpha", " Omega", " II", " III", " IV", " Zeta", " Sigma",
	" V", " IX", " Epsilon", " Lambda", " Delta", " Orion", " Hyper", " Centauri", " Proxima", " Ascension",
	" Theta", " Omicron", " Helix", " Zenith", " Quasar", " Arc", " Infinity", " Horizon", " Nebular", " Overdrive",
	" Singularity", " Expansion", " Genesis", " Aurora", " Nexus", " Supercluster", " Outbreak", " Terminal", " Hyperspace", " Mechanica",
	" Ultima", " Magna", " Maxima", " Omega Prime", " Sigma-7", " Eridani", " Kepler-22", " Trappist", " Circadia", " Pandora",
	" Sagittarius", " Aquarius", " Scorpius", " Galacticus", " Celestia", " Nova Prime", " Redux", " Mk-II", " Mk-III", " Mk-IV",
	" Mk-V", " Prototype", " Advanced", " Enhanced", " Modified", " Refit", " Retrofit", " Block-B", " Variant", " Revision",
	" Type-F", " Type-S", " Type-X", " Class-A", " Class-M", " Series-Z", " Tactical", " Strategic", " Extended", " Expanded",
	" Compact", " Lite", " Heavy", " Light", " Superheavy", " Dreadnought", " Carrier", " Cruiser", " Destroyer", " Frigate",
	" Corvette", " Interceptor",
];

const CYBERPUNK_PREFIXES: readonly string[] = [
	"Neon", "Cyber", "Digital", "Virtual", "Chrome", "Zero", "Binary", "Electric", "Pixel", "Circuit",
	"Nano", "Retro", "Future", "Hyper", "Infra", "Synth", "Byte", "Techno", "Cryo", "Quantum",
	"Augment", "Neuro", "Glitch", "Psyber", "Holo", "Cybernetic", "Datastream", "Pulse", "Digi", "Neural",
	"Echo", "Subsonic", "Overclock", "Turbo", "Hacker", "Cryptic", "Electro", "Mecha", "Dark", "Punk",
	"Plex", "Shadow", "Neurohack", "Retrowave", "Plasma", "Magneto", "Fission", "Hybrid", "Giga", "Mega",
	"Nova", "Hyperwave", "Synaptic", "Warp", "Protocol", "Xeno", "Cyberflux", "Neoncore", "Hackerwave", "Cyberdome",
	"Black ICE", "Flatline", "Killcode", "Razor", "Shard", "Jacked", "Ghost", "Phantom", "Anon", "Proxy",
	"Enigma", "Firewall", "Icepick", "Mainframe", "Deepweb", "Darknet", "Null", "Voidwalker", "Datamine", "Keylogger",
	"Backdoor", "Cracked", "Jailbreak", "Rootkit", "Spyware", "Malware", "Ransom", "Phreak", "Spoof", "Splice",
	"Synthwave", "Vapor", "Glitchcore", "Aether", "Vector", "Cortex", "Synapse", "Datamosh", "Laser", "Holochrome",
	"Nanite", "Exo", "Psycho", "Tox", "Dread", "Panzer", "Kommand", "Jäger", "Chromeflux", "Voidware",
	"Netforge",
];

const CYBERPUNK_MIDDLES: readonly string[] = [
	"Edge", "Circuit", "Matrix", "Blade", "Byte", "Nexus", "Grid", "Wave", "Core", "Link",
	"Stream", "Spark", "Flux", "Hack", "Shift", "Drift", "Loop", "Cipher", "Override", "Gateway",
	"Surge", "Echo", "Code", "Fragment", "Subroutine", "Neural", "Firewall", "Spectrum", "Daemon", "Overdrive",
	"Datalock", "Slicer", "Decryption", "Socket", "Algorithm", "Protocol", "Patch", "Injector", "Payload", "Megabyte",
	"Horizon", "Quantum", "Signal", "Shadow", "Pulse", "Download", "Databurst", "Neurobyte", "Bitstream", "Synthetica",
	"Compression", "Silicon", "Corehack", "Glitchwave", "Fracture", "Anomaly", "Breach", "Exploit", "Backdoor", "Root",
	"Shell", "Kernel", "Memory", "Stack", "Heap", "Buffer", "Register", "Thread", "Process", "Phantom",
	"Ghost", "Proxy", "Firebreak", "Encryption", "Keygen", "Backtrace", "Debug", "Crash", "Reset", "Reboot",
	"Reload", "Reroute", "Bypass", "Splice", "Resonance", "Frequency", "Wavelength", "Band", "Spectrum", "Latency",
	"Ping", "Trace", "Route", "Packet", "Frame", "Handshake", "Blackout", "Whitenoise", "Intercept", "Decode",
	"Encode", "Uplink", "Downlink", "Sidelink", "Hotwire", "Crosswire", "Livewire",
];

const CYBERPUNK_SUFFIXES: readonly string[] = [
	" Bar", " Lounge", " Spot", " Club", " Den", " Hub", " Terminal", " Sector", " Bunker", " Vault",
	" District", " Syndicate", " Node", " Point", " Complex", " HQ", " Network", " Crypt", " Arcade", " Outpost",
	" Haven", " Grid", " Nexus", " Cyberlab", " Command", " Chamber", " Overpass", " Hideout", " Spire", " Tower",
	" Warehouse", " Underground", " Dock", " Safehouse", " Exchange", " Workshop", " Dome", " Reactor", " Factory", " Observatory",
	" Labyrinth", " Marketplace", " Arena", " Scrapyard", " Hangar", " Drive", " Alley", " Slums", " Megatower", " Ruins",
	" Tunnels", " Elevation", " Substation", " Catwalk", " Bridge", " Skywalk", " Mezzanine", " Concourse", " Atrium", " Plaza",
	" Boulevard", " Parapet", " Rooftop", " Helipad", " Launchpad", " Server Farm", " Data Bank", " Control Room", " War Room", " Situation Room",
	" Ops Center", " Dispatch", " Lockup", " Black Site", " Safehouse", " Stash", " Bolt-hole", " Crashpad", " Flophouse", " Chop Shop",
	" Body Shop", " Clinic", " Ripperdoc", " Aug Parlor", " Fleshmarket", " Black Market", " Bazaar", " Souk", " Exchange", " Clearinghouse",
	" Stockade", " Yard", " Plant", " Mill", " Works", " Foundry", " Forge", " Smelter", " Refinery", " Pumping Station",
	" Filtration Plant", " Recycling Center",
];

function generateFantasyName(): string {
	const roll = randomInt(0, 99);
	if (roll < 40) {
		const n1 = pick(FANTASY_NOUNS);
		let n2 = pick(FANTASY_NOUNS);
		while (n2 === n1) {
			n2 = pick(FANTASY_NOUNS);
		}
		return `The ${n1} and the ${n2}`;
	} else if (roll < 80) {
		const adjective = pick(FANTASY_ADJECTIVES);
		return `The ${adjective} ${pick(FANTASY_NOUNS.filter((noun) => noun !== adjective))}`;
	}
	return `The ${pick(FANTASY_POSSESSORS)}'s ${pick(FANTASY_NOUNS)}`;
}

/** Combine one word of each list, without using a word twice ("Nexus Nexus"). */
function combineName(prefixes: readonly string[], middles: readonly string[], suffixes: readonly string[]): string {
	for (;;) {
		const name = `${pick(prefixes)} ${pick(middles)}${pick(suffixes)}`;
		const words = name.toLowerCase().split(" ");
		if (new Set(words).size === words.length) {
			return name;
		}
	}
}

function generateScifiName(): string {
	return combineName(SCIFI_PREFIXES, SCIFI_MIDDLES, SCIFI_SUFFIXES);
}

function generateCyberpunkName(): string {
	return combineName(CYBERPUNK_PREFIXES, CYBERPUNK_MIDDLES, CYBERPUNK_SUFFIXES);
}

/** Get a random building/establishment name for a genre. */
export function generateBuildingName(genre: Genre): string {
	switch (genre) {
		case "scifi":
			return generateScifiName();
		case "cyberpunk":
			return generateCyberpunkName();
		default:
			return generateFantasyName();
	}
}
