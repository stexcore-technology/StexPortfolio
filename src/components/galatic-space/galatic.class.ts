
interface IStar {
    /**
     * Identifier
     */
    id: number,
    /**
     * Star size
     */
    size: number
    /**
     * Coor X
     */
    coor_x: number,
    /**
     * Coor Y
     */
    coor_y: number,
    /**
     * Speed X
     */
    speed_x: number,
    /**
     * Speed Y
     */
    speed_y: number,
    /**
     * Default Speed X
     */
    default_speed_x: number,
    /**
     * Default Speed Y
     */
    default_speed_y: number,
    /**
     * Fill color
     */
    color: string,
}

/**
 * Star colors from the brand: mostly soft blue-white, a few pink and magenta
 */
const STAR_COLORS = ["#A9B4D0", "#A9B4D0", "#A9B4D0", "#A9B4D0", "#A9B4D0", "#F1F4FF", "#F88BC2", "#D1228E"];

/**
 * Coordinates run from 0 to this value on both axes (percent of the canvas)
 */
const MAX_COORD = 100;

/**
 * Longest step simulated at once, in seconds. A tab back from the background
 * resumes where it was instead of jumping by all the time it was away.
 */
const MAX_STEP = 0.1;

/**
 * How fast a pushed star eases back to its cruise speed (per second)
 */
const IMPACT_FACTOR = 3;

/**
 * Get range
 * @param min Min value
 * @param max Max value
 * @returns Value generated
 */
function range(min: number, max: number) {
    return (Math.random() * (max - min)) + min;
}

/**
 * Wrap a coordinate into [0, MAX_COORD), however far it moved (toroidal space)
 * @param value Coordinate
 */
function wrap(value: number) {
    return ((value % MAX_COORD) + MAX_COORD) % MAX_COORD;
}

/**
 * Galactic stars
 */
export class Galactic {

    /**
     * Stars
     */
    private stars: IStar[];

    /**
     * Pending animation frame; null when stopped
     */
    private frame: number | null = null;

    /**
     * Listenners
     */
    private listenners: {
        /**
         * Identifier
         */
        id: number
        /**
         * Event type
         */
        event: string,
        /**
         * Callback
         * @param args Arguments
         */
        callback: (...args: any[]) => void
    }[] = [];

    /**
     * Listenner
     */
    private hListenner = 0;
    
    /**
     * Constructor galactic
     */
    constructor() {
        // Get count stars
        const count_stars = range(90, 120);

        // Get stars
        this.stars = Array.from({ length: count_stars }, (_, i): IStar => {
            // Get default speed
            const default_speed_x = range(-0.6, 0.6);
            const default_speed_y = range(-0.6, 0.6);

            return {
                id: i,
                size: range(0.5, 1),
                coor_x: range(0, 100),
                coor_y: range(0, 100),
                speed_x: default_speed_x,
                speed_y: default_speed_y,
                default_speed_x: default_speed_x,
                default_speed_y: default_speed_y,
                color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
            };
        });
    }

    /**
     * Draw a star
     * @param ctx Canvas context
     * @param star Star Data
     */
    public drawStar(ctx: CanvasRenderingContext2D, star: IStar) {
        // Calculate position
        const x = (star.coor_x / 100) * ctx.canvas.width;
        const y = (star.coor_y / 100) * ctx.canvas.height;

        // Draw circle
        ctx.beginPath();
        ctx.arc(x, y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.fill();
    }

    /**
     * Apply acceleration by external alteration
     * @param delta_x Delta speed x
     * @param delta_y Delta speed y
     */
    public applyDelta(delta_x: number, delta_y: number) {
        // A NaN here (e.g. a zero-size canvas) would stick to every star forever
        if (!Number.isFinite(delta_x) || !Number.isFinite(delta_y)) return;

        for (const star of this.stars) {
            // Get depth factor
            const depthFactor = Math.pow(star.size, 3); // apply inpact depth factor
    
            // Apply delta
            star.speed_x += delta_x * depthFactor;
            star.speed_y += delta_y * depthFactor;
        }
    }
    
    /**
     * Get running status
     */
    public isRunning() {
        return this.frame !== null;
    }

    /**
     * Initialize operations. Runs on animation frames, which the browser pauses
     * while the page is hidden (another tab in front, minimized window) and keeps
     * running for any visible window, focused or not.
     */
    public initialize() {
        // Validate if is running
        if (this.frame !== null) throw new Error("Galactic is already running!");

        // Get current time
        let previewTime = performance.now();

        const tick = (currentTime: number) => {
            // Seconds since the last frame, capped so a long pause is one normal step
            const time_distance = Math.min(Math.max((currentTime - previewTime) / 1000, 0), MAX_STEP);

            previewTime = currentTime;

            // Share of the gap to the cruise speed closed in this step. Unlike a
            // linear step, it never overshoots, so speeds cannot blow up.
            const ease = 1 - Math.exp(-IMPACT_FACTOR * time_distance);

            for (const star of this.stars) {
                // Ease back to the cruise speed
                star.speed_x += (star.default_speed_x - star.speed_x) * ease;
                star.speed_y += (star.default_speed_y - star.speed_y) * ease;

                // Move, coming back in on the opposite side (toroidal effect)
                star.coor_x = wrap(star.coor_x + star.speed_x * time_distance);
                star.coor_y = wrap(star.coor_y + star.speed_y * time_distance);
            }

            // Emit current stars status
            this.emit("state", this.stars);

            // Schedule the next frame unless a listener stopped the loop
            if (this.frame !== null) this.frame = requestAnimationFrame(tick);
        };

        this.frame = requestAnimationFrame(tick);
    }

    /**
     * Stop operations
     */
    public stop() {
        if (this.frame === null) throw new Error("Galactic is not running!");

        // Cancel the next frame
        cancelAnimationFrame(this.frame);

        this.frame = null;
    }

    /**
     * Listen a change state event
     * @param event State event
     * @param callback Callback
     */
    public on(event: "state", callback: (stars: IStar[]) => void): number;
    /**
     * Define function logic
     */
    public on(event: string, callback: (...args: any[]) => void): number {
        const id = ++this.hListenner;

        // Append listenner
        this.listenners.push({ event, callback, id });
        
        return id;
    }

    /**
     * Emit current state
     * @param event State event
     * @param stars Stars state
     */
    public emit(event: "state", stars: IStar[]): void;
    /**
     * Define function logic
     */
    public emit(event: string, ...args: any[]): void {
        this.listenners.forEach((l) => {
            if(l.event === event) {
                l.callback(...args);
            }
        });
    }

    /**
     * Remove a listenner
     * @param id Identifier listenner
     */
    public removeListenner(id: number) {
        this.listenners = this.listenners.filter((l) => l.id !== id);
    }
    
}