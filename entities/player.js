import { CONFIG } from "../config.js";
import { Entity } from "./entity.js";

export const PLAYER_STATE = {
	IDLE: "IDLE",
	WALK: "WALK",
	ATTACK: "ATTACK",
	HURT: "HURT",
	DEAD: "DEAD",
};

export class Player extends Entity {
	constructor(x, y) {
		super(x, y, 16, 16);
		this.type = "player";

		this.speed = 90;
		this.state = PLAYER_STATE.IDLE;
		this.direction = "down";

		this.attackTime = 0;
		this.attackDuration = 0.25;
		this.invincibleTime = 0;
		this.invincibleDuration = 0.6;
	}

	update(dt, input) {
		console.log("[Player] input:", input);
		switch (this.state) {
			case PLAYER_STATE.IDLE:
			case PLAYER_STATE.WALK:
				this.handleMovement(dt, input);
				if (input.attack) this.startAttack();
				break;

			case PLAYER_STATE.ATTACK:
				this.attackTime -= dt;
				if (this.attackTime <= 0) this.state = PLAYER_STATE.IDLE;
				break;

			case PLAYER_STATE.HURT:
				this.invincibleTime -= dt;
				if (this.invincibleTime <= 0) this.state = PLAYER_STATE.IDLE;

			case PLAYER_STATE.DEAD:
				console.log("YOU ARE DEAD");
				break;
		}
	}

	handleMovement(dt, input) {
		let dx = 0;
		let dy = 0;

		if (input.left) {
			dx = -1;
			this.direction = "left";
		} else if (input.right) {
			dx = 1;
			this.direction = "right";
		} else if (input.up) {
			dy = -1;
			this.direction = "up";
		} else if (input.down) {
			dy = 1;
			this.direction = "down";
		}

		if (dx !== 0 || dy !== 0) {
			this.state = PLAYER_STATE.WALK;
			this.x += dx * this.speed * dt;
			this.y += dy * this.speed * dt;
		} else {
			this.state = PLAYER_STATE.IDLE;
		}

		this.clampToWorld();
	}

	startAttack() {
		if (this.state === PLAYER_STATE.ATTACK) return;

		this.state = PLAYER_STATE.ATTACK;
		this.attackTime = this.attackDuration;
	}

	takeDamage(amount) {
		if (this.invincibleTime > 0 || this.state === PLAYER_STATE.DEAD) return;

		this.invincibleTime = this.invincibleDuration;
		this.state = PLAYER_STATE.HURT;

		// Vida (systems/combat)
	}

	clampToWorld() {
		this.x = Math.max(0, Math.min(this.x, CONFIG.BASE_WIDTH - this.width));
		this.y = Math.max(0, Math.min(this.y, CONFIG.BASE_HEIGHT - this.height));
	}

	render(ctx) {
		ctx.fillStyle = this.getColorByState();
		ctx.fillRect(this.x, this.y, this.width, this.height);

		if (CONFIG.DEBUG) {
			ctx.fillStyle = "#ffffff";
			ctx.font = "8px monospace";
			ctx.fillText(this.direction, this.x - 2, this.y - 4);
			ctx.fillText(`x: ${this.x}, y: ${this.y}`, 8, 24);
		}
	}

	getColorByState() {
		switch (this.state) {
			case PLAYER_STATE.ATTACK:
				return "#ff525280";
			case PLAYER_STATE.HURT:
				return "#ffc10780";
			default:
				return "#4caf50";
		}
	}
}
