export class Input {
	constructor() {
		this.state = {
			up: false,
			down: false,
			left: false,
			right: false,
			attack: false,
		};

		this.#initKeyboard();
		this.#initTouch();
	}

	get up() {
		return this.state.up;
	}
	get down() {
		return this.state.down;
	}
	get left() {
		return this.state.left;
	}
	get right() {
		return this.state.right;
	}
	get attack() {
		return this.state.attack;
	}

	#initKeyboard() {
		window.addEventListener("keydown", (e) => {
			this.#setKey(e.key, true);
		});
		window.addEventListener("keyup", (e) => {
			this.#setKey(e.key, false);
		});
	}

	#setKey(key, pressed) {
		switch (key) {
			case "ArrowUp":
			case "w":
				this.state.up = pressed;
				break;
			case "ArrowDown":
			case "s":
				this.state.down = pressed;
				break;
			case "ArrowLeft":
			case "a":
				this.state.left = pressed;
				break;
			case "ArrowRight":
			case "d":
				this.state.right = pressed;
				break;
			case " ":
			case "Enter":
				this.state.attack = pressed;
				break;

			default:
				break;
		}
	}

	// --- Touch placeholder (Android) --- //
	#initTouch() {
		const bind = (id, key) => {
			const btn = document.getElementById(id);
			if (!btn) return;

			btn.addEventListener("pointerdown", () => (this.state[key] = true));
			btn.addEventListener("pointerup", () => (this.state[key] = false));
			btn.addEventListener("pointerleave", () => (this.state[key] = false));
		};

		bind("btn-left", "left");
		bind("btn-right", "right");
		bind("btn-up", "up");
		bind("btn-down", "down");
		bind("btn-a", "attack");
	}

	getState() {
		return this.state;
	}
}
