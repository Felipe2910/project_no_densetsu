import { CONFIG } from "../config.js";

export class Game {
    constructor(update, render) {
        this.update = update;
        this.render = render;

        this.fps = CONFIG.FPS.DEFAULT;
        this.step = 1 / this.fps;
        this.last = 0;
        this.accumulator = 0;
    }

    setFPS(fps) {
        this.fps = fps;
        this.step = 1 / fps;
    }

    start() {
        requestAnimationFrame(this.loop.bind(this));
    }

    loop(time) {
        const delta = (time - this.last) / 1000;
        this.last = time;
        this.accumulator += delta;
        
        while (this.accumulator >= this.step) {
            this.update(this.step);
            this.accumulator -= this.step;
        }

        this.render();
        requestAnimationFrame(this.loop.bind(this));
    }
}