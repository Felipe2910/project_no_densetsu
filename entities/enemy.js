import { Entity } from "./entity.js";

export class Enemy extends Entity {
	constructor(x, y, data) {
		super(x, y, data.width ?? 16, data.height ?? 16);

		this.type = data.type;
		this.name = data.name;
		this.hp = data.hp;
		this.maxHp = data.hp;
		this.speed = data.speed ?? 40;
		this.damage = data.damage ?? 1;
		this.exp = data.exp ?? 10;
		this.color = data.color ?? "#e53935";

		this.state = "IDLE";
	}

	update(dt) {
		// IA básica luego
	}

	render(ctx) {
		ctx.fillStyle = this.color;
		ctx.fillRect(this.x, this.y, this.width, this.height);

		// Opcional: Mostrar HP
		if (this.hp < this.maxHp) {
			const hpBarWidth = this.width;
			const hpBarHeight = 2;
			const hpPercent = this.hp / this.maxHp;

			ctx.fillStyle = "#000";
			ctx.fillRect(this.x, this.y - 4, hpBarWidth, hpBarHeight);

			ctx.fillStyle = "#0f0";
			ctx.fillRect(this.x, this.y - 4, hpBarWidth * hpPercent, hpBarHeight);
		}
	}
}
