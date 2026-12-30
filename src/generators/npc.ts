/** NPC Forge generator. */

import { Genre, Npc } from "../types";
import { generateNames } from "../data/npcNames";
import {
	NPC_AGES,
	NPC_BEARDS,
	NPC_BODY_TYPES,
	NPC_CLOTHING,
	NPC_COMPANIONS,
	NPC_GOALS,
	NPC_HAIR,
	NPC_HAIRCOLORS,
	NPC_HATS,
	NPC_LINEAGES,
	NPC_ORIGINS,
	NPC_POSTURES,
	NPC_RUMORS,
	NPC_SECRETS,
	NPC_SKINS,
	NPC_TRAITS,
	WeightedOption,
} from "../data/npc";
import { pick } from "../util/random";

type OptionPool = ReadonlyArray<readonly [string, string]>;

function pickOption(pool: OptionPool): WeightedOption {
	const [value, description] = pick(pool);
	return { value, description };
}

/** Roll a complete NPC for the given name genre. */
export function generateNpc(genre: Genre): Npc {
	const age = pickOption(NPC_AGES);
	const lineage = pickOption(NPC_LINEAGES);
	const origin = pickOption(NPC_ORIGINS);
	const secrets = pickOption(NPC_SECRETS);
	const rumors = pickOption(NPC_RUMORS);
	const companions = pickOption(NPC_COMPANIONS);
	const clothing = pickOption(NPC_CLOTHING);
	const hats = pickOption(NPC_HATS);
	const posture = pickOption(NPC_POSTURES);
	const bodytype = pickOption(NPC_BODY_TYPES);
	const hair = pickOption(NPC_HAIR);
	const haircolor = pickOption(NPC_HAIRCOLORS);
	const beard = pickOption(NPC_BEARDS);
	const skin = pickOption(NPC_SKINS);

	return {
		name: generateNames(genre),
		goal: pick(NPC_GOALS),
		trait: pick(NPC_TRAITS),
		age: age.value,
		ageDescription: age.description,
		lineage: lineage.value,
		lineageDescription: lineage.description,
		origin: origin.value,
		originDescription: origin.description,
		secrets: secrets.value,
		secretsDescription: secrets.description,
		rumors: rumors.value,
		rumorsDescription: rumors.description,
		companions: companions.value,
		companionsDescription: companions.description,
		clothing: clothing.value,
		clothingDescription: clothing.description,
		hats: hats.value,
		hatsDescription: hats.description,
		posture: posture.value,
		postureDescription: posture.description,
		bodytype: bodytype.value,
		bodytypeDescription: bodytype.description,
		hair: hair.value,
		hairDescription: hair.description,
		haircolor: haircolor.value,
		haircolorDescription: haircolor.description,
		beard: beard.value,
		beardDescription: beard.description,
		skin: skin.value,
		skinDescription: skin.description,
	};
}
