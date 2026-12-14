const animationIds = {};
const activeTrackers = new Map();
const activeAnimations = new Map();

let animationCount = 0;

function checkStyle() {
    let style = document.querySelector("#animatiny-style");

    if (!style) {
        style = document.createElement("style");
        style.id = "animatiny-style";
        document.head.appendChild(style);
    }

    return style;
}

function insertStyle(name, frames) {
    const style = checkStyle();

    let css = `@keyframes ${name} {`;

    for (const [key, values] of Object.entries(frames)) {
        css += `${key} {`;

        for (const [property, value] of Object.entries(values)) {
            css += `${property.replace(/[A-Z]/g, m => "-" + m.toLowerCase())}:${value};`;
        }

        css += "}";
    }

    css += "}";

    style.textContent += css;
}

function saveCSS(v) {
    const computed = getComputedStyle(v);
    const styles = {};

    for (let i = 0; i < computed.length; i++) {
        const property = computed[i];
        styles[property] = computed.getPropertyValue(property);
    }

    return {
        inline: v.getAttribute("style"),
        computed: styles
    };
}

function restoreCSS(v, original) {
    v.style.transition = "none";

    if (original.inline === null) {
        v.removeAttribute("style");
    } else {
        v.setAttribute("style", original.inline);
    }

    for (const [property, value] of Object.entries(original.computed)) {
        v.style.setProperty(property, value, "important");
    }

    v.getBoundingClientRect();

    if (original.inline === null) {
        v.removeAttribute("style");
    } else {
        v.setAttribute("style", original.inline);
    }
}

function wait(time, controller) {
    return new Promise(resolve => {
        const timer = setTimeout(() => {
            controller.timers.delete(timer);
            resolve(true);
        }, time);

        controller.timers.set(timer, resolve);
    });
}

function animate(v, name, duration = 1000, iteration = 1) {
    v.style.animation = `${name} ${duration}ms ${iteration} forwards`;
}

function effect(v, name, frames, duration = 1000, iteration = 1) {
    insertStyle(name, frames);
    animate(v, name, duration, iteration);
}

const at = {
    fadeIn(v, duration = 1000) {
        effect(v, "at-fade-in", {
            from: { opacity: 0 },
            to: { opacity: 1 }
        }, duration);
    },

    fadeOut(v, duration = 1000) {
        effect(v, "at-fade-out", {
            from: { opacity: 1 },
            to: { opacity: 0 }
        }, duration);
    },

    bgc(v, color, duration = 1000) {
        v.style.transition = `background-color ${duration}ms`;
        v.style.backgroundColor = color;
    },

    movePos(v, x, y, duration = 1000) {
        v.style.transition = `all ${duration}ms`;
        v.style.left = `${x}px`;
        v.style.top = `${y}px`;
    },

    moveX(v, x, duration = 1000) {
        v.style.transition = `left ${duration}ms`;
        v.style.left = `${x}px`;
    },

    moveY(v, y, duration = 1000) {
        v.style.transition = `top ${duration}ms`;
        v.style.top = `${y}px`;
    },

    rotate(v, deg, duration = 1000) {
        v.style.transition = `transform ${duration}ms`;
        v.style.transform = `rotate(${deg}deg)`;
    },

    resize(v, w, h, duration = 1000) {
        v.style.transition = `all ${duration}ms`;
        v.style.width = `${w}px`;
        v.style.height = `${h}px`;
    },

    scale(v, amount, duration = 1000) {
        v.style.transition = `transform ${duration}ms`;
        v.style.transform = `scale(${amount})`;
    },

    skew(v, x, y, duration = 1000) {
        v.style.transition = `transform ${duration}ms`;
        v.style.transform = `skew(${x}deg, ${y}deg)`;
    },

    shake(v, duration = 500, iteration = 1) {
        effect(v, "at-shake", {
            "0%": { transform: "translateX(0)" },
            "20%": { transform: "translateX(-10px)" },
            "40%": { transform: "translateX(10px)" },
            "60%": { transform: "translateX(-10px)" },
            "80%": { transform: "translateX(10px)" },
            "100%": { transform: "translateX(0)" }
        }, duration, iteration);
    },

    pulse(v, duration = 1000, iteration = 1) {
        effect(v, "at-pulse", {
            "0%": { transform: "scale(1)" },
            "50%": { transform: "scale(1.12)" },
            "100%": { transform: "scale(1)" }
        }, duration, iteration);
    },

    bounce(v, duration = 1000, iteration = 1) {
        effect(v, "at-bounce", {
            "0%, 100%": { transform: "translateY(0)" },
            "30%": { transform: "translateY(-30px)" },
            "50%": { transform: "translateY(0)" },
            "70%": { transform: "translateY(-15px)" }
        }, duration, iteration);
    },

    flash(v, duration = 1000, iteration = 1) {
        effect(v, "at-flash", {
            "0%, 50%, 100%": { opacity: 1 },
            "25%, 75%": { opacity: 0 }
        }, duration, iteration);
    },

    swing(v, duration = 1000, iteration = 1) {
        effect(v, "at-swing", {
            "0%": { transform: "rotate(0deg)" },
            "20%": { transform: "rotate(15deg)" },
            "40%": { transform: "rotate(-10deg)" },
            "60%": { transform: "rotate(5deg)" },
            "80%": { transform: "rotate(-5deg)" },
            "100%": { transform: "rotate(0deg)" }
        }, duration, iteration);
    },

    wobble(v, duration = 1000, iteration = 1) {
        effect(v, "at-wobble", {
            "0%": { transform: "translateX(0)" },
            "15%": { transform: "translateX(-20px) rotate(-5deg)" },
            "30%": { transform: "translateX(15px) rotate(3deg)" },
            "45%": { transform: "translateX(-10px) rotate(-3deg)" },
            "60%": { transform: "translateX(5px) rotate(2deg)" },
            "100%": { transform: "translateX(0) rotate(0)" }
        }, duration, iteration);
    },

    heartbeat(v, duration = 1000, iteration = 1) {
        effect(v, "at-heartbeat", {
            "0%, 100%": { transform: "scale(1)" },
            "14%": { transform: "scale(1.2)" },
            "28%": { transform: "scale(1)" },
            "42%": { transform: "scale(1.2)" },
            "70%": { transform: "scale(1)" }
        }, duration, iteration);
    },

    jello(v, duration = 1000, iteration = 1) {
        effect(v, "at-jello", {
            "0%, 100%": { transform: "skew(0deg, 0deg)" },
            "22%": { transform: "skew(10deg, 10deg)" },
            "33%": { transform: "skew(-8deg, -8deg)" },
            "44%": { transform: "skew(5deg, 5deg)" },
            "55%": { transform: "skew(-3deg, -3deg)" },
            "66%": { transform: "skew(0deg, 0deg)" }
        }, duration, iteration);
    },

    rubberBand(v, duration = 1000, iteration = 1) {
        effect(v, "at-rubber-band", {
            "0%": { transform: "scale(1)" },
            "30%": { transform: "scaleX(1.25) scaleY(0.75)" },
            "40%": { transform: "scaleX(0.75) scaleY(1.25)" },
            "50%": { transform: "scaleX(1.15) scaleY(0.85)" },
            "65%": { transform: "scaleX(0.95) scaleY(1.05)" },
            "75%": { transform: "scaleX(1.05) scaleY(0.95)" },
            "100%": { transform: "scale(1)" }
        }, duration, iteration);
    },

    flip(v, duration = 1000, iteration = 1) {
        effect(v, "at-flip", {
            "0%": { transform: "perspective(400px) rotateY(0)" },
            "100%": { transform: "perspective(400px) rotateY(360deg)" }
        }, duration, iteration);
    },

    rotateIn(v, duration = 1000) {
        effect(v, "at-rotate-in", {
            from: {
                opacity: 0,
                transform: "rotate(-180deg) scale(0.5)"
            },
            to: {
                opacity: 1,
                transform: "rotate(0) scale(1)"
            }
        }, duration);
    },

    rotateOut(v, duration = 1000) {
        effect(v, "at-rotate-out", {
            from: {
                opacity: 1,
                transform: "rotate(0) scale(1)"
            },
            to: {
                opacity: 0,
                transform: "rotate(180deg) scale(0.5)"
            }
        }, duration);
    },

    tada(v, duration = 1000, iteration = 1) {
        effect(v, "at-tada", {
            "0%": { transform: "scale(1) rotate(0)" },
            "10%, 20%": { transform: "scale(0.9) rotate(-5deg)" },
            "30%, 50%, 70%, 90%": { transform: "scale(1.1) rotate(5deg)" },
            "40%, 60%, 80%": { transform: "scale(1.1) rotate(-5deg)" },
            "100%": { transform: "scale(1) rotate(0)" }
        }, duration, iteration);
    },

    slideIn(v, direction = "left", duration = 1000) {
        const positions = {
            left: ["translateX(-100%)", "translateX(0)"],
            right: ["translateX(100%)", "translateX(0)"],
            top: ["translateY(-100%)", "translateY(0)"],
            bottom: ["translateY(100%)", "translateY(0)"]
        };

        const [from, to] = positions[direction] || positions.left;

        effect(v, "at-slide-in", {
            from: { transform: from },
            to: { transform: to }
        }, duration);
    },

    keyframe(v, keyNum, duration, untilNext, animId, styles) {
        if (!animationIds[animId]) {
            animationIds[animId] = [];
        }

        animationIds[animId].push({
            v,
            keyNum,
            duration,
            untilNext,
            styles
        });

        animationIds[animId].sort((a, b) => a.keyNum - b.keyNum);
    },

    keyframes(v, frames, animId = `at-animation-${++animationCount}`) {
        if (!Array.isArray(frames)) {
            throw new TypeError("keyframes() expects an array of frames.");
        }

        animationIds[animId] = frames.map((frame, index) => {
            const {
                duration,
                untilNext = 0,
                ...styles
            } = frame;

            return {
                v,
                keyNum: index + 1,
                duration,
                untilNext,
                styles
            };
        });

        return animId;
    },

    async play(animId) {
        const frames = animationIds[animId];

        if (!frames || frames.length === 0) {
            alert(`[Animatiny Error] Animation "${animId}" doesn't exist.`);
            return;
        }

        this.stop(animId);

        const controller = {
            cancelled: false,
            timers: new Map(),
            originals: new Map()
        };

        activeAnimations.set(animId, controller);

        for (const frame of frames) {
            if (controller.cancelled) return;

            const { v, duration, untilNext, styles } = frame;

            if (!controller.originals.has(v)) {
                controller.originals.set(v, saveCSS(v));
            }

            v.style.transition = `all ${duration}ms`;
            Object.assign(v.style, styles);

            if (!await wait(duration, controller)) return;
            if (!await wait(untilNext, controller)) return;
        }

        if (activeAnimations.get(animId) === controller) {
            activeAnimations.delete(animId);
        }
    },

    stop(animId) {
        const controller = activeAnimations.get(animId);
        if (!controller) return;

        controller.cancelled = true;

        for (const [timer, resolve] of controller.timers) {
            clearTimeout(timer);
            resolve(false);
        }

        controller.timers.clear();

        for (const [v, original] of controller.originals) {
            restoreCSS(v, original);
        }

        activeAnimations.delete(animId);
    },

    moveTo(v, target, time = 1000, follow = false) {
        this.stopMoveTo(v);

        const tracker = {
            stopped: false,
            timer: null
        };

        activeTrackers.set(v, tracker);

        const move = () => {
            if (tracker.stopped) return;

            const rect = v.getBoundingClientRect();

            v.style.transition = `all ${time}ms`;
            v.style.left = `${target.x - rect.width / 2}px`;
            v.style.top = `${target.y - rect.height / 2}px`;

            if (follow) {
                tracker.timer = setTimeout(move, time);
            }
        };

        move();
    },

    stopMoveTo(v) {
        const tracker = activeTrackers.get(v);
        if (!tracker) return;

        tracker.stopped = true;
        clearTimeout(tracker.timer);
        activeTrackers.delete(v);
    }
};

export default at;












