import { DataRegistry } from "./dataRegistry.js";

export class AssetLoader {
	static async loadAllData() {
		DataRegistry.enemies = await this.loadJSON("./data/enemies.json");
		DataRegistry.items = await this.loadJSON("./data/items.json");
		DataRegistry.overworld = await this.loadJSON("./data/worlds/overworld.json");
		DataRegistry.dungeon01 = await this.loadJSON("./data/worlds/forest_temple.json");
	}

	static async loadJSON(path) {
		const res = await fetch(path);
		if (!res.ok) throw new Error(`Failed loading ${path}`);
		return await res.json();
	}
}
