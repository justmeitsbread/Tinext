function getPair(element, attribute) {
    const raw = element.getAttribute(attribute);
    
    if (!raw) return null;
    const values = raw.trim().split(/\s+/).map(Number);
    if (values.length !== 2 || !values.every(Number.isFinite)) return null;
    
    return values;
}

let log = [];
let notificationQueue = [];
let isShowing = false;

function note(text, type = "note") {
    notificationQueue.push({ text: String(text), type });

    if (!isShowing) {
        showNext();
    }
}

function showNext() {
    if (notificationQueue.length === 0) {
        isShowing = false;
        return;
    }

    isShowing = true;

    const item = notificationQueue.shift();
    const isDark = getComputedStyle(document.body).backgroundColor === "rgb(0, 0, 0)";

    let col = isDark ? "black" : "white";
    const bg = isDark ? "white" : "black";

    const n = document.createElement("div");

    if (item.type === "note") {
        n.textContent = "• " + item.text;
    }

    if (item.type === "error") {
        col = "red";
        n.textContent = "! " + item.text;
    }

    if (item.type === "output") {
        col = isDark ? "gray" : "silver";
        n.textContent = "*" + item.text + "*";
        n.style.fontStyle = "italic";
    }

    if (item.type === "success") {
        col = "limegreen";
        n.textContent = "# " + item.text;
    }

    n.style.position = "fixed";
    n.style.display = "flex";
    n.style.right = "-210px";
    n.style.top = "50px";
    n.style.width = "200px";
    n.style.minHeight = "75px";
    n.style.height = "auto";
    n.style.background = bg;
    n.style.border = `5px solid ${col}`;
    n.style.fontSize = "20px";
    n.style.textAlign = "center";
    n.style.fontWeight = "900";
    n.style.justifyContent = "center";
    n.style.alignItems = "center";
    n.style.borderRadius = "20px";
    n.style.zIndex = "9999";
    n.style.boxSizing = "border-box";
    n.style.color = col;
    n.style.whiteSpace = "normal";

    document.body.appendChild(n);

    n.animate([
        { right: "-210px" },
        { right: "10px" }
    ], {
        duration: 500,
        fill: "forwards"
    });

    setTimeout(() => {
        const out = n.animate([
            { right: "10px" },
            { right: "-210px" }
        ], {
            duration: 500,
            fill: "forwards"
        });

        out.onfinish = () => {
            n.remove();
            showNext();
        };
    }, 2000);
}

const realLog = console.log.bind(console);

console.log = function(...args) {
    const message = args.map(a => {
        if (typeof a === "object" && a !== null) {
            try {
                return JSON.stringify(a);
            } catch {
                return String(a);
            }
        }

        return String(a);
    }).join(" ");

    log.push(message);
    realLog(...args);
    note(message, "output");
};

let nameList = [];

const text = document.querySelectorAll("text");
const part = document.querySelectorAll("part");
const layer = document.querySelectorAll("layer");
const sheet = document.querySelectorAll("sheet");
const panel = document.querySelectorAll("panel");
const timer = document.querySelectorAll("timer");
const prompt = document.querySelectorAll("prompt");

if (layer.length === 0) {
    note("you dont have any layers", "error");
}

text.forEach(t => {
    const h = document.createElement("h1");
    h.textContent = t.textContent;

    if (t.hasAttribute("txtcol")) {
        let s = t.getAttribute("txtcol");
        h.style.color = s;
    }

    if (t.hasAttribute("pos")) {
        let s = getPair(t, "pos");
        if (!s) return;

        h.style.position = "absolute";
        h.style.left = s[0] + "px";
        h.style.top = s[1] + "px";
    }

    if (t.hasAttribute("txtsize")) {
        let s = Number(t.getAttribute("txtsize"));
        if (!Number.isFinite(s)) return;

        h.style.fontSize = s + "px";
    }

    if (t.hasAttribute("txtglow")) {
        let s = t.getAttribute("txtglow").trim().split(/\s+/);
        h.style.textShadow = `${s[0]}px ${s[1]}px ${s[2]}px ${s[3]}`;
    }
    
    if (t.hasAttribute("name")) {
        let s = t.getAttribute("name");
        if (nameList.includes(s)) {
            note("name is already exist", "error")
        }
        else {
            nameList.push(s);
            h.id = s;
        }
    }

    t.replaceWith(h);
});

part.forEach(p => {
    const d = document.createElement("div");
    d.innerHTML = p.innerHTML;

    if (p.hasAttribute("size")) {
        let s = getPair(p, "size");
        if (!s) return;

        d.style.width = s[0] + "px";
        d.style.height = s[1] + "px";
    }

    if (p.hasAttribute("pos")) {
        let s = getPair(p, "pos");
        if (!s) return;

        d.style.position = "absolute";
        d.style.left = s[0] + "px";
        d.style.top = s[1] + "px";
    }

    if (p.hasAttribute("bgcol")) {
        let s = p.getAttribute("bgcol");
        d.style.background = s;
    }

    if (p.hasAttribute("txtcol")) {
        let s = p.getAttribute("txtcol");
        d.style.color = s;
    }

    if (p.hasAttribute("rad")) {
        let s = p.getAttribute("rad");

        if (s === "circle") {
            d.style.borderRadius = "100%";
        }

        else {
            d.style.borderRadius = s;
        }
    }

    if (p.hasAttribute("txtsize")) {
        let s = Number(p.getAttribute("txtsize"));
        if (!Number.isFinite(s)) return;

        d.style.fontSize = s + "px";
    }

    if (p.hasAttribute("txtglow")) {
        let s = p.getAttribute("txtglow").trim().split(/\s+/);
        d.style.textShadow = `${s[0]}px ${s[1]}px ${s[2]}px ${s[3]}`;
    }

    if (p.hasAttribute("partglow")) {
        let s = p.getAttribute("partglow").trim().split(/\s+/);
        d.style.boxShadow = `${s[0]}px ${s[1]}px ${s[2]}px ${s[3]}`;
    }

    if (p.hasAttribute("rotate")) {
        let s = Number(p.getAttribute("rotate"));
        if (!Number.isFinite(s)) return;

        d.style.transform = `rotate(${s}deg)`;
    }
    
    if (p.hasAttribute("name")) {
        let s = p.getAttribute("name");
        if (nameList.includes(s)) {
            note("name is already exist", "error")
        }
        else {
            nameList.push(s);
            d.id = s;
        }
    }

    p.replaceWith(d);
});

layer.forEach(l => {
    const d = document.createElement("div");
    d.style.width = "100%";
    d.style.height = "100%";
    d.style.margin = "0";
    d.style.position = "absolute";
    d.style.top = "0";
    d.style.left = "0";
    
    while (l.firstChild) {
        d.appendChild(l.firstChild);
    }
    
    if (l.hasAttribute("val")) {
        if (l.getAttribute("val").trim() === "") {
            note("layer val cannot be empty", "error");
        } else {
            d.style.zIndex = l.getAttribute("val");
        }
    } else {
        note("layer is missing its val attribute", "error");
    }
    
    l.replaceWith(d);
});

sheet.forEach(s => {
    const c = document.createElement("canvas");

    if (s.hasAttribute("size")) {
        let p = getPair(s, "size");
        if (!p) return;

        c.style.width = p[0] + "px";
        c.style.height = p[1] + "px";
    }

    if (s.hasAttribute("pos")) {
        let p = getPair(s, "pos");
        if (!p) return;

        c.style.position = "absolute";
        c.style.left = p[0] + "px";
        c.style.top = p[1] + "px";
    }

    const [w, h] = getPair(s, "size") || [300, 200];

    c.width = w;
    c.height = h;

    const x = c.getContext("2d");
    let draw = false;
    let type = "brush";

    x.globalCompositeOperation = "source-over";

    c.style.touchAction = "none";
    x.lineWidth = 3;
    x.lineCap = "round";
    x.lineJoin = "round";

    if (s.hasAttribute("brushsize")) {
        let p = Number(s.getAttribute("brushsize"));
        if (!Number.isFinite(p) || p <= 0) return;

        x.lineWidth = p;
    }

    const switcher = document.createElement("button");
    switcher.textContent = "Eraser";

    switcher.onclick = () => {
        type = type === "brush" ? "eraser" : "brush";

        x.globalCompositeOperation =
            type === "brush" ? "source-over" : "destination-out";

        switcher.textContent =
            type === "brush" ? "Eraser" : "Brush";
    };

    c.onpointerdown = e => {
        draw = true;
        c.setPointerCapture(e.pointerId);
        x.beginPath();
        x.moveTo(e.offsetX, e.offsetY);
    };

    c.onpointermove = e => {
        if (!draw) return;

        x.lineTo(e.offsetX, e.offsetY);
        x.stroke();
    };

    c.onpointerup = c.onpointercancel = () => {
        draw = false;
    };

    const container = document.createElement("div");

    container.append(c, switcher);
    s.replaceWith(container);
});

let panelVar = {};

panel.forEach(p => {
    const d = document.createElement("div");
    d.style.width = "250px";
    d.style.minHeight = "50px";
    d.style.height = "auto";
    d.style.background = "white";
    d.style.border = "1px solid black";
    d.style.position = "fixed";
    d.style.top = "100px";
    d.style.left = "50%";
    d.style.transform = "translateX(-50%)";
    d.style.textAlign = "center";
    d.textContent = "";

    if (p.hasAttribute("type")) {
        const s = p.getAttribute("type");

        if (s === "default") {
            const lines = p.textContent.split("/").map(t => t.trim());
            
            lines.forEach(t => {
                const dif = t.split(":").map(v => v.trim());
                const a = dif[0];
                const b = dif[1];
                const c = dif[2];
                
                if (!a || !b || !c) {
                    note("invalid panel configuration", "error");
                    return;
                }
                
                if (Object.hasOwn(panelVar, a)) {
                    note("panel name is already exist", "error");
                    return;
                }
                
                const label = document.createElement("h2");
                label.textContent = a;
                d.append(label);
                
                if (b === "switch") {
                    panelVar[a] = false;
                    const btn = document.createElement("button");
                    btn.style.background = "transparent";
                    btn.style.border = "transparent";
                    btn.style.fontWeight = "700";
                    btn.textContent = a + ": OFF";
                    btn.onclick = () => {
                        panelVar[a] = !panelVar[a];
                        btn.textContent = a + ": " + (panelVar[a] ? "ON" : "OFF");
                    };
                    d.append(btn);
                    
                } else if (b === "text") {
                    panelVar[a] = c;
                    const input = document.createElement("input");
                    input.type = "text";
                    input.placeholder = c;
                    input.oninput = () => { panelVar[a] = input.value; };
                    d.append(input);
                    
                } else if (b === "number") {
                    panelVar[a] = Number(c);
                    if (!Number.isFinite(panelVar[a])) {
                        note("invalid panel number", "error");
                        delete panelVar[a];
                        return;
                    }
                    
                    const input = document.createElement("input");
                    input.type = "number";
                    input.placeholder = c;
                    input.value = c;
                    input.oninput = () => { panelVar[a] = Number(input.value); };
                    d.append(input);
                    
                } else {
                    note("unknown panel type: " + b, "error");
                }
            });
        }
    }
    p.replaceWith(d);
});

timer.forEach(t => {
    if (t.hasAttribute("type")) {
        let total = 0;
        let current = 0;
        let currentB = 0;
        let currentC = 0;
        let count = 0;
        let per = 0;
        let limit = 0;
        let start = 0;
        let ta = 0;
        let tb = 0;
        let tc = 0;
        const s = t.getAttribute("type");
        
        if (s === "tick") {
            if (t.hasAttribute("per")) {
                const p = t.getAttribute("per");
                per = Number(p);
            }
            
            if (t.hasAttribute("limit")) {
                const c = t.getAttribute("limit");
                limit = Number(c);
            }
        }
        
        if (s === "stopwatch") {
            if (t.hasAttribute("limit")) {
                const c = t.getAttribute("limit");
                limit = Number(c);
            }
        }
        
        if (s === "counter") {
            if (t.hasAttribute("per")) {
                const p = t.getAttribute("per");
                per = Number(p);
            }
            
            if (t.hasAttribute("count")) {
                const c = t.getAttribute("count");
                count = Number(c);
            }
            
            if (t.hasAttribute("limit")) {
                const c = t.getAttribute("limit");
                limit = Number(c);
            }
        }
        
        if (s === "countdown") {
            if (t.hasAttribute("limit")) {
                const c = t.getAttribute("limit").split(":");
                tc = Number(c[0]);
                tb = Number(c[1]);
                ta = Number(c[2]);
            }
            
            if (t.hasAttribute("start")) {
                const c = t.getAttribute("start").split(":");
                currentC = Number(c[0]);
                currentB = Number(c[1]);
                current = Number(c[2]);
            }
        }
        
        if (t.hasAttribute("visible")) {
            if ((s === "tick" || s === "counter") && per === 0) {
                note("you forgot per or you put 0 on it, it will crash your browser or might cause lag, please change it to 1 or above", "error");
                return;
            }
            
            const v = t.getAttribute("visible");
            const h = document.createElement("h1");
            
            if (v === "hidden") {
                h.style.display = "none";
            }
            
            if (v === "shown") {
                if (s === "stopwatch") {
                    const time = setInterval(() => {
                        total++;
                        current++;
                        
                        if (current === 60) {
                            currentB++;
                            current = 0;
                        }
                    
                        if (currentB === 60) {
                            currentC++;
                            currentB = 0;
                        }
                        
                        h.textContent = `${currentC}:${currentB}:${current}`;
                        
                        if (limit === total) {
                            clearInterval(time);
                        }
                    }, 1000);
                    t.replaceWith(h);
                }
                
                if (s === "tick") {
                    const time = setInterval(() => {
                        total++;
                        current++;
                        
                        if (current === 60) {
                            currentB++;
                            current = 0;
                        }
                    
                        if (currentB === 60) {
                            currentC++;
                            currentB = 0;
                        }
                        
                        h.textContent = `${currentC}:${currentB}:${current}`;
                        
                        if (limit === total) {
                            clearInterval(time);
                        }
                    }, per);
                    t.replaceWith(h);
                }
                
                if (s === "counter") {
                    const time = setInterval(() => {
                        total += count;
                        
                        h.textContent = total;
                        
                        if (limit === total) {
                            clearInterval(time);
                        }
                    }, per);
                    t.replaceWith(h);
                }
                
                if (s === "countdown") {
                    const time = setInterval(() => {
                        total++;
                        current--;
                        
                        if (current === 0) {
                            currentB--;
                            current = 60;
                        }
                    
                        if (currentB === 0) {
                            currentC--;
                            currentB = 60;
                        }
                        
                        h.textContent = `${currentC}:${currentB}:${current}`;
                        
                        if (ta === current) {
                            if (tb === currentB) {
                                if (tc === currentC) {
                                    clearInterval(time);
                                }
                            }
                        }
                    }, 1000);
                    t.replaceWith(h);
                }
            }
        }
    }
})

prompt.forEach(p => {
    const i = document.createElement("input");
    
    if (p.hasAttribute("size")) {
        let s = getPair(p, "size");
        if (!s) return;

        i.style.width = s[0] + "px";
        i.style.height = s[1] + "px";
    }

    if (p.hasAttribute("pos")) {
        let s = getPair(p, "pos");
        if (!s) return;

        i.style.position = "absolute";
        i.style.left = s[0] + "px";
        i.style.top = s[1] + "px";
    }

    if (p.hasAttribute("bgcol")) {
        let s = p.getAttribute("bgcol");
        i.style.background = s;
    }

    if (p.hasAttribute("txtcol")) {
        let s = p.getAttribute("txtcol");
        i.style.color = s;
    }

    if (p.hasAttribute("rad")) {
        let s = p.getAttribute("rad");

        if (s === "circle") {
            i.style.borderRadius = "100%";
        }

        else {
            i.style.borderRadius = s;
        }
    }

    if (p.hasAttribute("txtsize")) {
        let s = Number(p.getAttribute("txtsize"));
        if (!Number.isFinite(s)) return;

        i.style.fontSize = s + "px";
    }
    
    if (p.hasAttribute("border")) {
        let s = p.getAttribute("border").split(" ");
        i.style.border = `${Number(s[0])}px solid ${s[1]}`;
    }
    
    if (p.hasAttribute("border-focus")) {
        let s = p.getAttribute("border-focus").split(" ");
        
        i.addEventListener("focus", () => {
            i.style.border = `${Number(s[0])}px solid ${s[1]}`;
        })
        
        i.addEventListener("blur", () => {
            i.style.border = "";
        })
    }
    
    i.addEventListener("keydown", e => {
        if (e.key !== "Enter") return;
        
        if (p.hasAttribute("split")) {
            let s = p.getAttribute("split");
            let txt = i.value.split(s);
            
            i.value = txt.join("");
        }
        
        if (p.hasAttribute("slice")) {
            let s = p.getAttribute("slice").split(" ");
            let txt = i.value.slice(Number(s[0]), Number(s[1])).trim();
            
            i.value = txt.join("");
        }
        
        if (p.hasAttribute("casing")) {
            let s = p.getAttribute("casing");
            
            if (s === "lower") {
                let txt = i.value.toLowerCase();
                i.value = txt;
            }
            
            if (s === "upper") {
                let txt = i.value.toUpperCase();
                i.value = txt;
            }
        }
        
        if (p.hasAttribute("get")) {
            let s = p.getAttribute("get");
            
            if (s === "numbers") {
                let txt = i.value;
                i.value = txt.match(/[0-9]+/g).join("");
            }
            
            if (s === "texts") {
                let txt = i.value;
                i.value = txt.match(/[A-Za-z]+/g).join("");
            }
        }
    })
    
    document.body.append(i)
})





















