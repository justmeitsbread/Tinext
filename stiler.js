const animationProperties = [
    "width", "height", "minWidth", "minHeight",
    "maxWidth", "maxHeight", "top", "left",
    "right", "bottom", "inset", "insetBlock",
    "insetInline", "translate", "perspective",
    "borderRadius", "borderTopLeftRadius",
    "borderTopRightRadius", "borderBottomLeftRadius",
    "borderBottomRightRadius", "outlineWidth",
    "outlineOffset", "fontSize", "textIndent",
    "letterSpacing", "wordSpacing", "marginTop",
    "marginBottom", "marginLeft", "marginRight",
    "paddingTop", "paddingBottom", "paddingLeft",
    "paddingRight", "gap", "rowGap", "columnGap",
    "scrollMargin", "scrollPadding", "columnWidth"
];

function validateUnit(value, property) {
    if (typeof value !== "string") {
        alert(
            `[Stiler Error] ${property}: Make it a string and add px.\nExample: "${value}px"`
        );
        return false;
    }
    return true;
}

function setUnit(v, property, value) {
    if (validateUnit(value, property)) {
        v.style[property] = value;
    }
}

function setUnits(v, property, values) {
    for (const value of values) {
        if (!validateUnit(value, property)) return;
    }
    v.style[property] = values.join(" ");
}

function style(v, sty, val) {
    v.style[sty] = val;
}

const st = {
    /* size */
    width: (v, n) => setUnit(v, "width", n),
    height: (v, n) => setUnit(v, "height", n),
    minWidth: (v, n) => setUnit(v, "minWidth", n),
    minHeight: (v, n) => setUnit(v, "minHeight", n),
    maxWidth: (v, n) => setUnit(v, "maxWidth", n),
    maxHeight: (v, n) => setUnit(v, "maxHeight", n),
    w: (v, n) => setUnit(v, "width", n),
    h: (v, n) => setUnit(v, "height", n),
    miw: (v, n) => setUnit(v, "minWidth", n),
    mih: (v, n) => setUnit(v, "minHeight", n),
    maw: (v, n) => setUnit(v, "maxWidth", n),
    mah: (v, n) => setUnit(v, "maxHeight", n),
    aspectRatio: (v, n) => v.style.aspectRatio = n,
    aR: (v, n) => v.style.aspectRatio = n,

    /* position */
    top: (v, n) => setUnit(v, "top", n),
    left: (v, n) => setUnit(v, "left", n),
    right: (v, n) => setUnit(v, "right", n),
    bottom: (v, n) => setUnit(v, "bottom", n),
    t: (v, n) => setUnit(v, "top", n),
    l: (v, n) => setUnit(v, "left", n),
    r: (v, n) => setUnit(v, "right", n),
    b: (v, n) => setUnit(v, "bottom", n),
    x: (v, n) => setUnit(v, "left", n),
    y: (v, n) => setUnit(v, "top", n),
    pos: (v, n) => v.style.position = n,
    p: (v, n) => v.style.position = n,
    zIndex: (v, n) => v.style.zIndex = n,
    z: (v, n) => v.style.zIndex = n,
    inset: (v, n) => setUnit(v, "inset", n),
    i: (v, n) => setUnit(v, "inset", n),
    insetBlock: (v, n) => setUnit(v, "insetBlock", n),
    iB: (v, n) => setUnit(v, "insetBlock", n),
    insetInline: (v, n) => setUnit(v, "insetInline", n),
    iI: (v, n) => setUnit(v, "insetInline", n),
    float: (v, n) => v.style.float = n,
    fl: (v, n) => v.style.float = n,
    clear: (v, n) => v.style.clear = n,
    cl: (v, n) => v.style.clear = n,

    /* transform */
    deg: (v, n) => v.style.transform = `rotate(${n}deg)`,
    rotate: (v, n) => v.style.rotate = n,
    rot: (v, n) => v.style.rotate = n,
    scale: (v, n) => v.style.scale = n,
    sc: (v, n) => v.style.scale = n,
    translate: (v, n) => setUnit(v, "translate", n),
    tr: (v, n) => setUnit(v, "translate", n),
    skew: (v, n) => v.style.transform = `skew(${n})`,
    sk: (v, n) => v.style.transform = `skew(${n})`,
    transformOrigin: (v, n) => v.style.transformOrigin = n,
    tO: (v, n) => v.style.transformOrigin = n,
    transformStyle: (v, n) => v.style.transformStyle = n,
    tS: (v, n) => v.style.transformStyle = n,
    perspective: (v, n) => setUnit(v, "perspective", n),
    per: (v, n) => setUnit(v, "perspective", n),
    backfaceVisibility: (v, n) => v.style.backfaceVisibility = n,
    bFV: (v, n) => v.style.backfaceVisibility = n,

    /* colors */
    color: (v, n) => v.style.color = n,
    textColor: (v, n) => v.style.color = n,
    tc: (v, n) => v.style.color = n,
    bg: (v, n) => v.style.background = n,
    bgc: (v, n) => v.style.background = n,
    background: (v, n) => v.style.background = n,
    backgroundColor: (v, n) => v.style.backgroundColor = n,
    opacity: (v, n) => v.style.opacity = n,
    opa: (v, n) => v.style.opacity = n,
    accentColor: (v, n) => v.style.accentColor = n,
    aC: (v, n) => v.style.accentColor = n,
    caretColor: (v, n) => v.style.caretColor = n,
    cC: (v, n) => v.style.caretColor = n,

    /* borders */
    border: (v, w, type = "", c = "") => v.style.border = `${w}px ${type} ${c}`,
    borderColor: (v, n) => v.style.borderColor = n,
    bc: (v, n) => v.style.borderColor = n,
    borderStyle: (v, n) => v.style.borderStyle = n,
    bs: (v, n) => v.style.borderStyle = n,
    borderWidth: (v, n) => v.style.borderWidth = `${n}px`,
    bw: (v, n) => v.style.borderWidth = `${n}px`,
    borderLeft: (v, w, type = "", c = "") => v.style.borderLeft = `${w}px ${type} ${c}`,
    bL: (v, w, type = "", c = "") => v.style.borderLeft = `${w}px ${type} ${c}`,
    borderRight: (v, w, type = "", c = "") => v.style.borderRight = `${w}px ${type} ${c}`,
    bR: (v, w, type = "", c = "") => v.style.borderRight = `${w}px ${type} ${c}`,
    borderTop: (v, w, type = "", c = "") => v.style.borderTop = `${w}px ${type} ${c}`,
    bT: (v, w, type = "", c = "") => v.style.borderTop = `${w}px ${type} ${c}`,
    borderBottom: (v, w, type = "", c = "") => v.style.borderBottom = `${w}px ${type} ${c}`,
    bB: (v, w, type = "", c = "") => v.style.borderBottom = `${w}px ${type} ${c}`,
    borderRadius: (v, n) => setUnit(v, "borderRadius", n),
    br: (v, n) => setUnit(v, "borderRadius", n),
    borderTopLeftRadius: (v, n) => setUnit(v, "borderTopLeftRadius", n),
    bTLr: (v, n) => setUnit(v, "borderTopLeftRadius", n),
    borderTopRightRadius: (v, n) => setUnit(v, "borderTopRightRadius", n),
    bTRr: (v, n) => setUnit(v, "borderTopRightRadius", n),
    borderBottomLeftRadius: (v, n) => setUnit(v, "borderBottomLeftRadius", n),
    bBLr: (v, n) => setUnit(v, "borderBottomLeftRadius", n),
    borderBottomRightRadius: (v, n) => setUnit(v, "borderBottomRightRadius", n),
    bBRr: (v, n) => setUnit(v, "borderBottomRightRadius", n),
    borderBlock: (v, n) => v.style.borderBlock = n,
    bbl: (v, n) => v.style.borderBlock = n,
    borderInline: (v, n) => v.style.borderInline = n,
    bi: (v, n) => v.style.borderInline = n,
    borderBlockStart: (v, n) => v.style.borderBlockStart = n,
    bbs: (v, n) => v.style.borderBlockStart = n,
    borderBlockEnd: (v, n) => v.style.borderBlockEnd = n,
    bbe: (v, n) => v.style.borderBlockEnd = n,
    borderInlineStart: (v, n) => v.style.borderInlineStart = n,
    bis: (v, n) => v.style.borderInlineStart = n,
    borderInlineEnd: (v, n) => v.style.borderInlineEnd = n,
    bie: (v, n) => v.style.borderInlineEnd = n,

    /* outline */
    outline: (v, n) => v.style.outline = n,
    ol: (v, n) => v.style.outline = n,
    outlineColor: (v, n) => v.style.outlineColor = n,
    oC: (v, n) => v.style.outlineColor = n,
    outlineStyle: (v, n) => v.style.outlineStyle = n,
    oS: (v, n) => v.style.outlineStyle = n,
    outlineWidth: (v, n) => setUnit(v, "outlineWidth", n),
    oW: (v, n) => setUnit(v, "outlineWidth", n),
    outlineOffset: (v, n) => setUnit(v, "outlineOffset", n),
    oO: (v, n) => setUnit(v, "outlineOffset", n),

    /* box */
    boxSizing: (v, n) => v.style.boxSizing = n,
    bsi: (v, n) => v.style.boxSizing = n,
    boxShadow: (v, x, y, n) => v.style.boxShadow = `${x}px ${y}px ${n}`,
    bsh: (v, x, y, n) => v.style.boxShadow = `${x}px ${y}px ${n}`,
    overflow: (v, n) => v.style.overflow = n,
    ov: (v, n) => v.style.overflow = n,
    overflowX: (v, n) => v.style.overflowX = n,
    oX: (v, n) => v.style.overflowX = n,
    overflowY: (v, n) => v.style.overflowY = n,
    oY: (v, n) => v.style.overflowY = n,

    /* font */
    fontSize: (v, n) => setUnit(v, "fontSize", n),
    fs: (v, n) => setUnit(v, "fontSize", n),
    textSize: (v, n) => setUnit(v, "fontSize", n),
    ts: (v, n) => setUnit(v, "fontSize", n),
    fontFamily: (v, n) => v.style.fontFamily = n,
    ff: (v, n) => v.style.fontFamily = n,
    fontWeight: (v, n) => v.style.fontWeight = n,
    fW: (v, n) => v.style.fontWeight = n,
    fontStyle: (v, n) => v.style.fontStyle = n,
    fS: (v, n) => v.style.fontStyle = n,
    fontVariant: (v, n) => v.style.fontVariant = n,
    fV: (v, n) => v.style.fontVariant = n,
    fontStretch: (v, n) => v.style.fontStretch = n,
    fSt: (v, n) => v.style.fontStretch = n,
    fontKerning: (v, n) => v.style.fontKerning = n,
    fK: (v, n) => v.style.fontKerning = n,
    fontFeatureSettings: (v, n) => v.style.fontFeatureSettings = n,
    fFS: (v, n) => v.style.fontFeatureSettings = n,

    /* text */
    whiteSpace: (v, n) => v.style.whiteSpace = n,
    ws: (v, n) => v.style.whiteSpace = n,
    textAlign: (v, n) => v.style.textAlign = n,
    ta: (v, n) => v.style.textAlign = n,
    textJustify: (v, n) => v.style.textJustify = n,
    tj: (v, n) => v.style.textJustify = n,
    textDecoration: (v, n) => v.style.textDecoration = n,
    tD: (v, n) => v.style.textDecoration = n,
    textTransform: (v, n) => v.style.textTransform = n,
    tT: (v, n) => v.style.textTransform = n,
    textIndent: (v, n) => setUnit(v, "textIndent", n),
    tI: (v, n) => setUnit(v, "textIndent", n),
    textOverflow: (v, n) => v.style.textOverflow = n,
    tOvf: (v, n) => v.style.textOverflow = n,
    textWrap: (v, n) => v.style.textWrap = n,
    tW: (v, n) => v.style.textWrap = n,
    textOrientation: (v, n) => v.style.textOrientation = n,
    tOr: (v, n) => v.style.textOrientation = n,
    textShadow: (v, x, y, n) => v.style.textShadow = `${x}px ${y}px ${n}`,
    tsh: (v, x, y, n) => v.style.textShadow = `${x}px ${y}px ${n}`,
    letterSpacing: (v, n) => setUnit(v, "letterSpacing", n),
    lS: (v, n) => setUnit(v, "letterSpacing", n),
    lineHeight: (v, n) => v.style.lineHeight = n,
    lH: (v, n) => v.style.lineHeight = n,
    wordSpacing: (v, n) => setUnit(v, "wordSpacing", n),
    wS: (v, n) => setUnit(v, "wordSpacing", n),
    direction: (v, n) => v.style.direction = n,
    dir: (v, n) => v.style.direction = n,

    /* alignment */
    alignContent: (v, n) => v.style.alignContent = n,
    ac: (v, n) => v.style.alignContent = n,
    alignItems: (v, n) => v.style.alignItems = n,
    ai: (v, n) => v.style.alignItems = n,
    alignSelf: (v, n) => v.style.alignSelf = n,
    as: (v, n) => v.style.alignSelf = n,
    justifyContent: (v, n) => v.style.justifyContent = n,
    jc: (v, n) => v.style.justifyContent = n,
    justifyItems: (v, n) => v.style.justifyItems = n,
    ji: (v, n) => v.style.justifyItems = n,
    justifySelf: (v, n) => v.style.justifySelf = n,
    js: (v, n) => v.style.justifySelf = n,

    /* display */
    display: (v, n) => v.style.display = n,
    dis: (v, n) => v.style.display = n,
    flex: (v, n) => v.style.flex = n,
    flexDirection: (v, n) => v.style.flexDirection = n,
    fD: (v, n) => v.style.flexDirection = n,
    flexWrap: (v, n) => v.style.flexWrap = n,
    fWr: (v, n) => v.style.flexWrap = n,
    flexGrow: (v, n) => v.style.flexGrow = n,
    fG: (v, n) => v.style.flexGrow = n,
    flexShrink: (v, n) => v.style.flexShrink = n,
    fSh: (v, n) => v.style.flexShrink = n,
    flexBasis: (v, n) => v.style.flexBasis = n,
    fB: (v, n) => v.style.flexBasis = n,
    order: (v, n) => v.style.order = n,
    ord: (v, n) => v.style.order = n,

    /* grid */
    gridTemplateColumns: (v, n) => v.style.gridTemplateColumns = n,
    gTC: (v, n) => v.style.gridTemplateColumns = n,
    gridTemplateRows: (v, n) => v.style.gridTemplateRows = n,
    gTR: (v, n) => v.style.gridTemplateRows = n,
    gridTemplateAreas: (v, n) => v.style.gridTemplateAreas = n,
    gTA: (v, n) => v.style.gridTemplateAreas = n,
    gridAutoColumns: (v, n) => v.style.gridAutoColumns = n,
    gAC: (v, n) => v.style.gridAutoColumns = n,
    gridAutoRows: (v, n) => v.style.gridAutoRows = n,
    gAR: (v, n) => v.style.gridAutoRows = n,
    gridAutoFlow: (v, n) => v.style.gridAutoFlow = n,
    gAF: (v, n) => v.style.gridAutoFlow = n,
    gridColumn: (v, n) => v.style.gridColumn = n,
    gC: (v, n) => v.style.gridColumn = n,
    gridRow: (v, n) => v.style.gridRow = n,
    gR: (v, n) => v.style.gridRow = n,
    gridArea: (v, n) => v.style.gridArea = n,
    gA: (v, n) => v.style.gridArea = n,

    /* spacing */
    margin: (v, t, r, b, l) => setUnits(v, "margin", [t, r, b, l]),
    padding: (v, t, r, b, l) => setUnits(v, "padding", [t, r, b, l]),
    marginTop: (v, n) => setUnit(v, "marginTop", n),
    mT: (v, n) => setUnit(v, "marginTop", n),
    marginBottom: (v, n) => setUnit(v, "marginBottom", n),
    mB: (v, n) => setUnit(v, "marginBottom", n),
    marginLeft: (v, n) => setUnit(v, "marginLeft", n),
    mL: (v, n) => setUnit(v, "marginLeft", n),
    marginRight: (v, n) => setUnit(v, "marginRight", n),
    mR: (v, n) => setUnit(v, "marginRight", n),
    paddingTop: (v, n) => setUnit(v, "paddingTop", n),
    pT: (v, n) => setUnit(v, "paddingTop", n),
    paddingBottom: (v, n) => setUnit(v, "paddingBottom", n),
    pB: (v, n) => setUnit(v, "paddingBottom", n),
    paddingLeft: (v, n) => setUnit(v, "paddingLeft", n),
    pL: (v, n) => setUnit(v, "paddingLeft", n),
    paddingRight: (v, n) => setUnit(v, "paddingRight", n),
    pR: (v, n) => setUnit(v, "paddingRight", n),
    gap: (v, n) => setUnit(v, "gap", n),
    gp: (v, n) => setUnit(v, "gap", n),
    rowGap: (v, n) => setUnit(v, "rowGap", n),
    rG: (v, n) => setUnit(v, "rowGap", n),
    columnGap: (v, n) => setUnit(v, "columnGap", n),
    cG: (v, n) => setUnit(v, "columnGap", n),

    /* cursor and interaction */
    cursor: (v, n) => v.style.cursor = n,
    cur: (v, n) => v.style.cursor = n,
    pointerEvents: (v, n) => v.style.pointerEvents = n,
    pE: (v, n) => v.style.pointerEvents = n,
    userSelect: (v, n) => v.style.userSelect = n,
    uS: (v, n) => v.style.userSelect = n,
    touchAction: (v, n) => v.style.touchAction = n,
    tA: (v, n) => v.style.touchAction = n,
    resize: (v, n) => v.style.resize = n,
    rs: (v, n) => v.style.resize = n,
    appearance: (v, n) => v.style.appearance = n,
    app: (v, n) => v.style.appearance = n,

    /* visibility */
    visibility: (v, n) => v.style.visibility = n,
    vis: (v, n) => v.style.visibility = n,
    contentVisibility: (v, n) => v.style.contentVisibility = n,
    cV: (v, n) => v.style.contentVisibility = n,
    objectFit: (v, n) => v.style.objectFit = n,
    oF: (v, n) => v.style.objectFit = n,
    objectPosition: (v, n) => v.style.objectPosition = n,
    oP: (v, n) => v.style.objectPosition = n,
    clipPath: (v, n) => v.style.clipPath = n,
    cP: (v, n) => v.style.clipPath = n,

    /* filters and effects */
    filter: (v, n) => v.style.filter = n,
    fil: (v, n) => v.style.filter = n,
    backdropFilter: (v, n) => v.style.backdropFilter = n,
    bF: (v, n) => v.style.backdropFilter = n,
    mixBlendMode: (v, n) => v.style.mixBlendMode = n,
    mBM: (v, n) => v.style.mixBlendMode = n,
    isolation: (v, n) => v.style.isolation = n,
    iso: (v, n) => v.style.isolation = n,

    /* scroll */
    scrollBehavior: (v, n) => v.style.scrollBehavior = n,
    sB: (v, n) => v.style.scrollBehavior = n,
    scrollSnapType: (v, n) => v.style.scrollSnapType = n,
    sST: (v, n) => v.style.scrollSnapType = n,
    scrollSnapAlign: (v, n) => v.style.scrollSnapAlign = n,
    sSA: (v, n) => v.style.scrollSnapAlign = n,
    scrollMargin: (v, n) => setUnit(v, "scrollMargin", n),
    sM: (v, n) => setUnit(v, "scrollMargin", n),
    scrollPadding: (v, n) => setUnit(v, "scrollPadding", n),
    sP: (v, n) => setUnit(v, "scrollPadding", n),

    /* columns */
    columnCount: (v, n) => v.style.columnCount = n,
    cCt: (v, n) => v.style.columnCount = n,
    columnRule: (v, n) => v.style.columnRule = n,
    cR: (v, n) => v.style.columnRule = n,
    columnWidth: (v, n) => setUnit(v, "columnWidth", n),
    cW: (v, n) => setUnit(v, "columnWidth", n),

    /* animation */
    anim: (v, id, time, type = "ease") => {
        v.style.animation = `${id} ${time}s ${type}`;
    },
    animation: (v, id, time, type = "ease") => {
        v.style.animation = `${id} ${time}s ${type}`;
    },

    /* helpers */
    show(v, opa = false, type = "flex") {
        if (!opa) v.style.display = type;
        else v.style.opacity = 1;
    },

    hide(v, opa = false) {
        if (!opa) v.style.display = "none";
        else v.style.opacity = 0;
    },

    style,

    css(v, properties) {
        for (const property in properties) {
            const value = properties[property];

            if (
                animationProperties.includes(property) &&
                !validateUnit(value, property)
            ) continue;

            v.style[property] = value;
        }
    }
};

export default st;










