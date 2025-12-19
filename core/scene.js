// src/core/scene.js
import { WorldLoader } from "../world/worldLoader.js";

export class Scene {
	constructor() {
		this.currentRoom = null;
		this.transitioning = false;
	}

	async init() {
		this.currentRoom = await WorldLoader.load("overworld");
	}

	async update(dt, input) {
		if (!this.currentRoom || this.transitioning) return;

		this.currentRoom.update(dt, input);

		const player = this.currentRoom.entities.getPlayer();
		if (!player) return;

		const transport = this.currentRoom.checkTransport(player);
		if (transport) {
			await this.changeRoom(transport);
		}
	}

	render(ctx) {
		if (this.currentRoom) this.currentRoom.render(ctx);
	}

	async changeRoom(transport) {
		this.transitioning = true;

		const { world, room, spawn } = transport.target;

		this.currentRoom = await WorldLoader.load(world, room);

		const player = this.currentRoom.entities.getPlayer();
		if (player && spawn) {
			player.x = spawn.x;
			player.y = spawn.y;
		}

		this.transitioning = false;
	}
}
