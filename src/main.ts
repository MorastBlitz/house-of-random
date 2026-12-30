/** House of Random — Obsidian plugin entry point. */

import { normalizePath, Notice, Plugin, TFile, WorkspaceLeaf } from "obsidian";
import { HouseOfRandomView, VIEW_TYPE_HOR } from "./view";
import { DEFAULT_SETTINGS, HorSettingTab, HorSettings } from "./settings";
import { TOOLS, ToolId } from "./types";

export default class HouseOfRandomPlugin extends Plugin {
	settings: HorSettings = { ...DEFAULT_SETTINGS };

	async onload(): Promise<void> {
		await this.loadSettings();

		this.registerView(VIEW_TYPE_HOR, (leaf) => new HouseOfRandomView(leaf, this));

		this.addRibbonIcon("dice", "Open House of Random", () => {
			void this.activateView();
		});

		this.addCommand({
			id: "open-house-of-random",
			name: "Open House of Random",
			callback: () => {
				void this.activateView();
			},
		});

		for (const tool of TOOLS) {
			this.addCommand({
				id: `generate-${tool.id}`,
				name: `Generate: ${tool.label}`,
				callback: () => {
					void this.activateView(tool.id);
				},
			});
		}

		this.addSettingTab(new HorSettingTab(this.app, this));
	}

	/** Open (or reveal) the panel, optionally switching it to a specific tool. */
	async activateView(tool?: ToolId): Promise<void> {
		const { workspace } = this.app;
		let leaf: WorkspaceLeaf | null = workspace.getLeavesOfType(VIEW_TYPE_HOR)[0] ?? null;

		if (!leaf) {
			leaf = workspace.getRightLeaf(false);
			if (!leaf) {
				return;
			}
			await leaf.setViewState({ type: VIEW_TYPE_HOR, active: true });
		}

		await workspace.revealLeaf(leaf);

		if (tool && leaf.view instanceof HouseOfRandomView) {
			leaf.view.setTool(tool);
		}
	}

	/** Create a note from generated Markdown, avoiding filename collisions. */
	async createNoteFromMarkdown(toolLabel: string, title: string, markdown: string): Promise<TFile | null> {
		const rawFolder = this.settings.noteFolder.trim();
		const folder = rawFolder ? normalizePath(rawFolder) : "";

		if (folder && !this.app.vault.getAbstractFileByPath(folder)) {
			try {
				await this.app.vault.createFolder(folder);
			} catch (error) {
				// Folder may already exist; ignore.
			}
		}

		const base = this.buildNoteName(toolLabel, title);
		const prefix = folder ? `${folder}/` : "";
		let path = `${prefix}${base}.md`;
		let counter = 1;
		while (this.app.vault.getAbstractFileByPath(path)) {
			path = `${prefix}${base} ${counter}.md`;
			counter++;
		}

		try {
			const file = await this.app.vault.create(path, markdown);
			new Notice(`House of Random: created ${file.path}`);
			return file;
		} catch (error) {
			new Notice("House of Random: could not create the note.");
			return null;
		}
	}

	private buildNoteName(toolLabel: string, title: string): string {
		const format = this.settings.noteNameFormat.trim() || "{{name}}";
		const raw = format.replace(/\{\{name\}\}/g, title).replace(/\{\{tool\}\}/g, toolLabel);
		return sanitizeFilename(raw || title || "House of Random");
	}

	async loadSettings(): Promise<void> {
		this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}
}

/** Strip characters that are invalid in file names, and leading dots (hidden files). */
function sanitizeFilename(input: string): string {
	const cleaned = input
		.replace(/[\\/:*?"<>|#^[\]]/g, "")
		.replace(/\s+/g, " ")
		.replace(/^[\s.]+/, "")
		.trim()
		.slice(0, 120);
	return cleaned || "House of Random";
}
