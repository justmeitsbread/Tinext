const dom = {
    doc: document,
    win: window,
    
    id: element => document.getElementById(element),
    all: selector => document.querySelectorAll(selector),
    one: selector => document.querySelector(selector),

    getAttr: (element, name) => element.getAttribute(name),
    hasClass: (element, name) => element.classList.contains(name),
    hasId: (element, name) => element.id === name,
    getId: element => element.id,
    getText: element => element.textContent,

    getChild: element => element.children,
    getParent: element => element.parentElement,
    firstElem: element => element.firstElementChild,
    lastElem: element => element.lastElementChild,
    nextElem: element => element.nextElementSibling,
    prevElem: element => element.previousElementSibling,
    countChild: element => element.childElementCount,
    closestElem: (element, selector) => element.closest(selector),

    collides(a, b) {
        const A = a.getBoundingClientRect();
        const B = b.getBoundingClientRect();

        return (
            A.left < B.right &&
            A.right > B.left &&
            A.top < B.bottom &&
            A.bottom > B.top
        );
    }
};

const time = {
    delay: num => new Promise(resolve => setTimeout(resolve, num)),
    loop: (fn, num) => setInterval(fn, num),

    stopAllTime(id) {
        clearTimeout(id);
        clearInterval(id);
    },

    sat(id) {
        clearTimeout(id);
        clearInterval(id);
    },

    stopDelay: id => clearTimeout(id),
    stopLoop: id => clearInterval(id),
    sd: id => clearTimeout(id),
    sl: id => clearInterval(id)
};

const storage = {
    save: (key, value) =>
        localStorage.setItem(key, JSON.stringify(value)),

    load: key => {
        const value = localStorage.getItem(key);
        return value === null ? null : JSON.parse(value);
    }
};

const css = {
    style: (element, type, value) =>
        element.style[type] = value,

    anim: (element, animId, time, type) =>
        element.style.animation = `${animId} ${time}s ${type}`,

    getStyle: (element, property) =>
        getComputedStyle(element).getPropertyValue(property)
};

const html = {
    create: (tag, parent = document.body) => {
        const el = document.createElement(tag);
        parent.appendChild(el);
        return el;
    },
    createList: (elements = [], parent = document.body) => {
        return elements.map(el => {
            const els = document.createElement(el);
            parent.appendChild(els);
            return els
        })
    },
    cl: (elements = [], parent = document.body) => {
        return elements.map(el => {
            const els = document.createElement(el);
            parent.appendChild(els);
            return els
        })
    },
    
    idList: (elements = [], type) => {
        if (type === "sorted") {
            const result = {};
            
            elements.forEach((el, i) => {
                let name = "";
                let n = i;

                do {
                    name = String.fromCharCode(97 + n % 26) + name;
                    n = Math.floor(n / 26) - 1;
                } while (n >= 0);

                result[name.padStart(6, "a")] = document.getElementById(el);
            });

            return result;
        }
        
        if (type === "byid") {
            return Object.fromEntries(
                elements.map(id => [
                    id,
                    document.getElementById(id)
                ])
            );
        }
    },
    
    remove: element => element.remove(),

    addElemBefore: (element, node) => element.before(node),
    addElemAfter: (element, node) => element.after(node),
    replaceElemWith: (element, node) => element.replaceWith(node),

    text: (element, str) => element.textContent = str,
    inner: (element, str) => element.innerHTML = str,

    addId: (element, name) => element.id = name,
    addClass: (element, name) => element.classList.add(name),
    attr: (element, name, value) =>
        element.setAttribute(name, value),

    append: (parent, child) => parent.appendChild(child),
    rmcl: (element, name) => element.classList.remove(name),
    rncl: (element, name) => element.classList.toggle(name),

    aeb: (element, node) => element.before(node),
    aef: (element, node) => element.after(node),
    rew: (element, node) => element.replaceWith(node)
};

const js = {
    repeat(num, fn) {
        for (let i = 0; i < num; i++) fn(i);
    },

    each(array, fn) {
        for (let i = 0; i < array.length; i++) {
            fn(array[i], i);
        }
    },

    eventListener: (element, type, callback) =>
        element.addEventListener(type, callback),

    el: (element, type, callback) =>
        element.addEventListener(type, callback),

    log: (...text) => console.log(...text),
    warn: (...text) => console.warn(...text),
    error: (...text) => console.error(...text),

    toggle: value => !value
};


const math = {
    random: num => Math.floor(Math.random() * num),

    add: (v, num) => v + num,
    minus: (v, num) => v - num,
    multiply: (v, num) => v * num,
    divide: (v, num) => v / num,

    ao: v => v + 1,
    mo: v => v - 1,

    round: num => Math.round(num),
    ceil: num => Math.ceil(num),
    floor: num => Math.floor(num),
    abs: num => Math.abs(num),

    min(...nums) {
        const values =
            nums.length === 1 && Array.isArray(nums[0])
                ? nums[0]
                : nums;

        return Math.min(...values);
    },

    max(...nums) {
        const values =
            nums.length === 1 && Array.isArray(nums[0])
                ? nums[0]
                : nums;

        return Math.max(...values);
    },

    chance: (f, s = 100) => Math.random() < f / s,

    chances: rewards => {
        const total = rewards.reduce(
            (sum, reward) => sum + reward[1], 0
        );

        let random = Math.random() * total;

        for (const reward of rewards) {
            random -= reward[1];

            if (random < 0) {
                return reward[0];
            }
        }
    },

    pity(v, limit, takeoff, multiple = false) {
        let count = 0;

        const probability = v[0] / v[1];
        const bonus = 1 / takeoff;

        const boosted = multiple
            ? probability + probability * bonus
            : probability + bonus;

        return () => {
            count++;

            const chance = count >= limit
                ? boosted
                : probability;

            const result = Math.random() < chance;

            if (result || count >= limit) {
                count = 0;
            }

            if (result) count = 0;
            
            return result;
        };
    }
};


const strings = {
    tr: str => str.trim(),
    tuc: str => str.toUpperCase(),
    tlc: str => str.toLowerCase()
};

const sound = {
    playSound: element => element.play(),
    pauseSound: element => element.pause(),

    setTimeSound: (element, num) =>
        element.currentTime = num,

    setVolumeSound: (element, num) =>
        element.volume = num,

    pls: element => element.play(),
    pas: element => element.pause(),

    sts: (element, num) => element.currentTime = num,
    svs: (element, num) => element.volume = num
};

const arrays = {
    firstArrayValue: array => array[0],
    lastArrayValue: array => array[array.length - 1],

    shuffleArrayValue(array) {
        const shuffle = array.slice();

        for (let i = shuffle.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [shuffle[i], shuffle[j]] = [shuffle[j], shuffle[i]];
        }

        return shuffle;
    },

    fav: array => array[0],
    lav: array => array[array.length - 1],

    sav: array => arrays.shuffleArrayValue(array)
};

const browser = {
    reloadPage: () => location.reload(),
    redirect: url => location.href = url
};

const net = {
    retrieve: async (url) => {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        return response.json();
    },

    send: async (url, data) => {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        return response.json();
    }
};

const tinext = {
    dom,
    time,
    storage,
    css,
    html,
    js,
    math,
    strings,
    sound,
    arrays,
    browser,
    net,

    ...dom,
    ...time,
    ...storage,
    ...css,
    ...html,
    ...js,
    ...math,
    ...strings,
    ...sound,
    ...arrays,
    ...browser,
    ...net
};

export {
    dom, time, storage, css, html, js,
    math, strings, sound, arrays, browser
};

export default tinext;










