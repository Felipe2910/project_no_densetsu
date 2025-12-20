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
			console.log("[Scene] Transport detected:", transport);
			console.log("[Scene] Transport.target:", transport.target);
			console.log("[Scene] Target.world:", transport.target?.world);
			await this.changeRoom(transport);
		}
	}

	render(ctx) {
		if (this.currentRoom) this.currentRoom.render(ctx);
	}

	async changeRoom(transport) {
		this.transitioning = true;

		// ✅ Ahora usa transport.target correctamente
		if (!transport.target) {
			console.error("[Scene] Transport missing 'target' property:", transport);
			this.transitioning = false;
			return;
		}

		const { world, room, entrance } = transport.target;

		if (!world || !room) {
			console.error("[Scene] Invalid transport target:", transport.target);
			this.transitioning = false;
			return;
		}

		console.log(`[Scene] Loading: ${world} -> ${room} (entrance: ${entrance || "default"})`);

		this.currentRoom = await WorldLoader.load(world, room);

		const player = this.currentRoom.entities.getPlayer();
		if (player) {
			// Si hay entrance definida, usar coordenadas de entrada
			if (entrance && this.currentRoom.mapData.entrances?.[entrance]) {
				const spawnPoint = this.currentRoom.mapData.entrances[entrance];
				player.x = spawnPoint.x;
				player.y = spawnPoint.y;
			}
			// Si hay spawn en el transport, usarlo
			else if (transport.target.spawn) {
				player.x = transport.target.spawn.x;
				player.y = transport.target.spawn.y;
			}
		}

		this.transitioning = false;
	}
}
