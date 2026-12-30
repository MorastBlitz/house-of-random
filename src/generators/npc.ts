/** NPC Forge generator. */

import { Genre, Npc } from "../types";
import { generateNames } from "../data/npcNames";
import { NPC, Option } from "../data/npc";
import { pickFitting, pickText } from "../util/random";

/** Roll a complete NPC for the given genre. */
export function generateNpc(genre: Genre): Npc {
	// Every choice adds its tags, so that later choices suit the earlier ones.
	const tags: string[] = [genre];
	const roll = (options: readonly Option[]): Option => {
		const option = pickFitting(options, tags);
		tags.push(...(option.tags ?? []));
		return option;
	};

	const age = roll(NPC.ages);
	const lineage = roll(NPC.lineages);
	const origin = roll(NPC.origins);
	const secrets = roll(NPC.secrets);
	const rumors = roll(NPC.rumors);
	const companions = roll(NPC.companions);
	const clothing = roll(NPC.clothing);
	const hats = roll(NPC.hats);
	const posture = roll(NPC.postures);
	const bodytype = roll(NPC.bodytypes);
	const hair = roll(NPC.hairs);
	const haircolor = roll(NPC.haircolors);
	const beard = roll(NPC.beards);
	const skin = roll(NPC.skins);

	return {
		name: generateNames(genre),
		goal: pickText(NPC.goals, tags),
		trait: pickText(NPC.traits, tags),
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
