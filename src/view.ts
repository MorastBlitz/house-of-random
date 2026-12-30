/** The House of Random tabbed panel view. */

import { ItemView, MarkdownRenderer, MarkdownView, Notice, WorkspaceLeaf } from "obsidian";
import type HouseOfRandomPlugin from "./main";
import { GENRES, GENRE_LABELS, Genre, TOOLS, ToolDefinition, ToolId } from "./types";
import { GeneratedResult, generateResult } from "./generators";
import { resultTitle, toMarkdown } from "./render/markdown";

export const VIEW_TYPE_HOR = "house-of-random-view";

interface CurrentResult {
	toolLabel: string;
	title: string;
	markdown: string;
}

interface SavedItem extends CurrentResult {
	id: number;
}

export class HouseOfRandomView extends ItemView {
	plugin: HouseOfRandomPlugin;

	private activeTool: ToolId = "npc";
	private genre: Genre = "fantasy";
	private current: CurrentResult | null = null;
	private saved: SavedItem[] = [];
	private nextSavedId = 1;

	private resultEl: HTMLElement | null = null;
	private savedListEl: HTMLElement | null = null;
	private lastMarkdownView: MarkdownView | null = null;

	constructor(leaf: WorkspaceLeaf, plugin: HouseOfRandomPlugin) {
		super(leaf);
		this.plugin = plugin;
	}

	getViewType(): string {
		return VIEW_TYPE_HOR;
	}

	getDisplayText(): string {
		return "House of Random";
	}

	getIcon(): string {
		return "dice";
	}

	async onOpen(): Promise<void> {
		// Remember the last active note so "Insert" still works when this
		// panel (in the sidebar) takes focus and clears workspace.activeEditor.
		const active = this.app.workspace.getActiveViewOfType(MarkdownView);
		if (active) {
			this.lastMarkdownView = active;
		}
		this.registerEvent(
			this.app.workspace.on("active-leaf-change", (leaf) => {
				if (leaf?.view instanceof MarkdownView) {
					this.lastMarkdownView = leaf.view;
				}
			})
		);

		this.buildUi();
		await this.generate();
	}

	/** Switch the active generator (used by commands). */
	setTool(tool: ToolId): void {
		this.activeTool = tool;
		this.buildUi();
		void this.generate();
	}

	private toolDef(): ToolDefinition {
		return TOOLS.find((tool) => tool.id === this.activeTool) ?? TOOLS[0];
	}

	private buildUi(): void {
		const root = this.contentEl;
		root.empty();
		root.addClass("hor-view");

		// ---- Tool tabs ----
		const tabs = root.createDiv({ cls: "hor-tabs" });
		for (const tool of TOOLS) {
			const tab = tabs.createEl("button", { cls: "hor-tab", text: tool.label });
			if (tool.id === this.activeTool) {
				tab.addClass("is-active");
			}
			tab.onclick = () => this.setTool(tool.id);
		}

		// ---- Toolbar (genre + generate) ----
		const toolbar = root.createDiv({ cls: "hor-toolbar" });
		const def = this.toolDef();
		if (def.hasGenre) {
			toolbar.createEl("label", { text: "Genre" });
			const select = toolbar.createEl("select");
			for (const g of GENRES) {
				select.createEl("option", { value: g, text: GENRE_LABELS[g] });
			}
			select.value = this.genre;
			select.onchange = () => {
				this.genre = select.value as Genre;
			};
		}
		toolbar.createDiv({ cls: "hor-spacer" });
		const generateBtn = toolbar.createEl("button", { cls: "hor-btn", text: "Generate" });
		generateBtn.onclick = () => void this.generate();

		// ---- Result ----
		this.resultEl = root.createDiv({ cls: "hor-result" });

		// ---- Actions ----
		const actions = root.createDiv({ cls: "hor-toolbar" });
		actions.createEl("button", { cls: "hor-btn hor-btn-secondary", text: "Save to list" }).onclick = () =>
			this.saveCurrent();
		actions.createEl("button", { cls: "hor-btn hor-btn-secondary", text: "Copy" }).onclick = () =>
			void this.copyCurrent();
		actions.createEl("button", { cls: "hor-btn hor-btn-secondary", text: "Insert" }).onclick = () =>
			this.insertCurrent();
		actions.createEl("button", { cls: "hor-btn hor-btn-gold", text: "New note" }).onclick = () =>
			void this.createNote();

		// ---- Session list ----
		const saved = root.createDiv({ cls: "hor-saved" });
		saved.createDiv({ cls: "hor-saved-header" }).createEl("h4", { text: "Session results" });
		this.savedListEl = saved.createDiv({ cls: "hor-saved-list" });

		this.renderSaved();
		this.renderCurrent();
	}

	private async generate(): Promise<void> {
		const def = this.toolDef();
		const result: GeneratedResult = generateResult(def.id, this.genre);
		this.current = {
			toolLabel: def.label,
			title: resultTitle(result),
			markdown: toMarkdown(result),
		};
		await this.renderCurrent();
	}

	private async renderCurrent(): Promise<void> {
		if (!this.resultEl) {
			return;
		}
		this.resultEl.empty();
		if (!this.current) {
			this.resultEl.createDiv({ cls: "hor-empty", text: "Press “Generate” to create something random." });
			return;
		}
		await MarkdownRenderer.render(this.app, this.current.markdown, this.resultEl, "", this);
	}

	private saveCurrent(): void {
		if (!this.current) {
			return;
		}
		this.saved.unshift({ id: this.nextSavedId++, ...this.current });
		this.renderSaved();
	}

	private renderSaved(): void {
		if (!this.savedListEl) {
			return;
		}
		this.savedListEl.empty();
		if (this.saved.length === 0) {
			this.savedListEl.createDiv({ cls: "hor-empty", text: "Saved results will appear here." });
			return;
		}
		for (const item of this.saved) {
			const row = this.savedListEl.createDiv({ cls: "hor-saved-item" });
			const label = row.createSpan({ text: `${item.toolLabel}: ${item.title}` });
			label.onclick = async () => {
				this.current = { toolLabel: item.toolLabel, title: item.title, markdown: item.markdown };
				await this.renderCurrent();
			};
			const remove = row.createEl("button", { cls: "hor-delete", text: "✕" });
			remove.onclick = (event) => {
				event.stopPropagation();
				this.saved = this.saved.filter((entry) => entry.id !== item.id);
				this.renderSaved();
			};
		}
	}

	private async copyCurrent(): Promise<void> {
		if (!this.current) {
			return;
		}
		try {
			await navigator.clipboard.writeText(this.current.markdown);
			new Notice("House of Random: copied to clipboard.");
		} catch (error) {
			new Notice("House of Random: could not access the clipboard.");
		}
	}

	/** Prefer the last active note; fall back to the currently active one. */
	private resolveMarkdownView(): MarkdownView | null {
		const candidate = this.lastMarkdownView;
		if (candidate && this.app.workspace.getLeavesOfType("markdown").some((leaf) => leaf.view === candidate)) {
			return candidate;
		}
		return this.app.workspace.getActiveViewOfType(MarkdownView);
	}

	private insertCurrent(): void {
		if (!this.current) {
			return;
		}
		const view = this.resolveMarkdownView();
		if (view) {
			view.editor.replaceSelection(this.current.markdown);
			new Notice("House of Random: inserted into the active note.");
		} else {
			new Notice("House of Random: open a note to insert into.");
		}
	}

	private async createNote(): Promise<void> {
		if (!this.current) {
			return;
		}
		const file = await this.plugin.createNoteFromMarkdown(
			this.current.toolLabel,
			this.current.title,
			this.current.markdown
		);
		if (file) {
			await this.app.workspace.getLeaf(true).openFile(file);
		}
	}
}
