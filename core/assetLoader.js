export class AssetLoader {
	static cache = new Map();

	static async loadAllData() {
		// Cargar datos base
		await Promise.all([
			this.loadAndCache("enemies", "./data/entities/enemies.json"),
			this.loadAndCache("items", "./data/entities/items.json"),
			this.loadAndCache("tilesets", "./data/tilesets/overworld.json"),
		]);
	}

	static async loadWorld(worldId) {
		return await this.loadAndCache(`world_${worldId}`, `./data/worlds/${worldId}.json`);
	}

	static async loadMap(mapId) {
		return await this.loadAndCache(`map_${mapId}`, `./data/maps/${mapId}.json`);
	}

	static async loadAndCache(key, path) {
		if (this.cache.has(key)) {
			return this.cache.get(key);
		}

		const data = await this.loadJSON(path);
		this.cache.set(key, data);
		return data;
	}

	static async loadJSON(path) {
		try {
			const res = await fetch(path);
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			return await res.json();
		} catch (error) {
			console.error(`[AssetLoader] Failed loading ${path}:`, error);
			throw error;
		}
	}

	static get(key) {
		return this.cache.get(key);
	}
}
