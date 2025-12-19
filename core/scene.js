import { WorldLoader } from "../world/worldLoader.js";

export class Scene {
	constructor() {
		this.currentRoom = null;
		this.transitioning = false;
	}

	async init() {
		this.currentRoom = await WorldLoader.load("overworld");
        console.log("Scene initialized with room:", this.currentRoom);
	}

	update(dt, input) {
		console.log("Scene update: ", dt);
		if (!this.currentRoom || this.transitioning) return;
		this.currentRoom.update(dt, input);
	}

	render(ctx) {
		if (!this.currentRoom) return;
		this.currentRoom.render(ctx);
	}

	checkRoomExit() {
		const player = this.currentRoom.entities.getPlayer();
		if (!player) return null;

		if (player.x < 0) return "left";
		if (
			player.x + player.width >
			this.currentRoom.tileMap.width * this.currentRoom.tileMap.tileSize
		)
			return "right";

		if (player.y < 0) return "up";
		if (
			player.y + player.height >
			this.currentRoom.tileMap.height * this.currentRoom.tileMap.tileSize
		)
			return "down";

		return null;
	}
}
