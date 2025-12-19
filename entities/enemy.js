import { Entity } from "./entity.js";

export class Enemy extends Entity {
	constructor(x, y, data) {
		super(x, y, data.width ?? 16, data.height ?? 16);

		this.type = data.type;
		this.hp = data.hp;
		this.speed = data.speed ?? 40;
		this.damage = data.damage ?? 1;

		this.state = "IDLE";
	}

	update(dt) {
		// IA básica luego
	}

	render(ctx) {
		ctx.fillStyle = "#e53935";
		ctx.fillRect(this.x, this.y, this.width, this.height);
	}
}
