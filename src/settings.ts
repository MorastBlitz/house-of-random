/** Plugin settings and settings tab. */

import { App, PluginSettingTab, Setting } from "obsidian";
import type HouseOfRandomPlugin from "./main";

const REPOSITORY = "https://github.com/MorastBlitz/house-of-random";
const MANUAL = `${REPOSITORY}/blob/main/docs/manual.md`;
const LICENSE = `${REPOSITORY}/blob/main/LICENSE`;

export interface HorSettings {
	/** Vault folder for notes created with "New note". Empty = vault root. */
	noteFolder: string;
	/** Title template; supports {{name}} and {{tool}}. */
	noteNameFormat: string;
}

export const DEFAULT_SETTINGS: HorSettings = {
	noteFolder: "",
	noteNameFormat: "{{name}}",
};

export class HorSettingTab extends PluginSettingTab {
	plugin: HouseOfRandomPlugin;

	constructor(app: App, plugin: HouseOfRandomPlugin) {
		super(app, plugin);
		this.plugin = plugin;
	}

	display(): void {
		const { containerEl } = this;
		containerEl.empty();

		containerEl.createEl("h2", { text: "House of Random" });

		new Setting(containerEl)
			.setName("Note folder")
			.setDesc('Vault folder for notes created with "New note". Leave empty to use the vault root.')
			.addText((text) =>
				text
					.setPlaceholder("House of Random")
					.setValue(this.plugin.settings.noteFolder)
					.onChange(async (value) => {
						this.plugin.settings.noteFolder = value.trim();
						await this.plugin.saveSettings();
					})
			);

		new Setting(containerEl)
			.setName("Note name format")
			.setDesc("Template for new note titles. Use {{name}} for the generated title and {{tool}} for the generator name.")
			.addText((text) =>
				text
					.setPlaceholder("{{name}}")
					.setValue(this.plugin.settings.noteNameFormat)
					.onChange(async (value) => {
						this.plugin.settings.noteNameFormat = value;
						await this.plugin.saveSettings();
					})
			);

		new Setting(containerEl).setName("About this plugin").setHeading();

		new Setting(containerEl)
			.setName(`Version ${this.plugin.manifest.version}`)
			.setDesc("Source code, new versions and bug reports on GitHub. Free and open source under the MIT License.")
			.addButton((button) => button.setButtonText("User guide").onClick(() => window.open(MANUAL)))
			.addButton((button) => button.setButtonText("GitHub").onClick(() => window.open(REPOSITORY)))
			.addButton((button) => button.setButtonText("License").onClick(() => window.open(LICENSE)));
	}
}
