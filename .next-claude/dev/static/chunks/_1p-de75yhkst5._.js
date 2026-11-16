(()=>{"use strict";(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/components/al-aire.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AlAire",
    ()=>AlAire
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/icons.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
/** Copies of the names in one half of the track; enough to cover the widest screens. */ const REPEAT = 6;
function AlAire({ label, names, labels }) {
    _s();
    const [paused, setPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const half = Array.from({
        length: REPEAT
    }, ()=>names).flat();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: paused ? "al-aire is-paused" : "al-aire",
        "aria-label": label,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "al-aire-label",
                children: label
            }, void 0, false, {
                fileName: "[project]/app/components/al-aire.tsx",
                lineNumber: 27,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "sr-only",
                children: names.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: n
                    }, n, false, {
                        fileName: "[project]/app/components/al-aire.tsx",
                        lineNumber: 30,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/components/al-aire.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "al-aire-cinta",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "al-aire-pista",
                    children: [
                        0,
                        1
                    ].map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            children: half.map((n, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: n
                                }, i, false, {
                                    fileName: "[project]/app/components/al-aire.tsx",
                                    lineNumber: 38,
                                    columnNumber: 17
                                }, this))
                        }, h, false, {
                            fileName: "[project]/app/components/al-aire.tsx",
                            lineNumber: 36,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/app/components/al-aire.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/components/al-aire.tsx",
                lineNumber: 33,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "al-aire-pausa",
                onClick: ()=>setPaused((p)=>!p),
                "aria-label": paused ? labels.play : labels.pause,
                children: paused ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlayIcon"], {}, void 0, false, {
                    fileName: "[project]/app/components/al-aire.tsx",
                    lineNumber: 50,
                    columnNumber: 19
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PauseIcon"], {}, void 0, false, {
                    fileName: "[project]/app/components/al-aire.tsx",
                    lineNumber: 50,
                    columnNumber: 34
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/components/al-aire.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/al-aire.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
_s(AlAire, "LP+gq1++PMwIUyU0wT6HzqErKY0=");
_c = AlAire;
var _c;
__turbopack_context__.k.register(_c, "AlAire");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/components/cine.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Cine",
    ()=>Cine
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/audio.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/icons.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$media$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/media.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function Cine({ id, title, lede, allHref, allLabel, items, labels, prev, next, pieceLabel, ofLabel }) {
    _s();
    const track = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const activeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const drag = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const n = items.length;
    const go = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "Cine.useCallback[go]": (i)=>{
            const el = track.current;
            const li = el?.children[Math.max(0, Math.min(n - 1, i))];
            if (!el || !li) return;
            const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            el.scrollTo({
                left: li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2,
                behavior: smooth ? "smooth" : "auto"
            });
        }
    }["Cine.useCallback[go]"], [
        n
    ]);
    // The first and last pieces can reach the centre: pad the strip by half the space they leave.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Cine.useEffect": ()=>{
            const el = track.current;
            if (!el) return;
            const pad = {
                "Cine.useEffect.pad": ()=>{
                    const first = el.firstElementChild;
                    const last = el.lastElementChild;
                    if (!first || !last) return;
                    el.style.setProperty("--pad-start", `${Math.max(0, (el.clientWidth - first.offsetWidth) / 2)}px`);
                    el.style.setProperty("--pad-end", `${Math.max(0, (el.clientWidth - last.offsetWidth) / 2)}px`);
                }
            }["Cine.useEffect.pad"];
            pad();
            const ro = new ResizeObserver(pad);
            ro.observe(el);
            return ({
                "Cine.useEffect": ()=>ro.disconnect()
            })["Cine.useEffect"];
        }
    }["Cine.useEffect"], []);
    // The piece nearest the centre is on air; whatever was playing elsewhere stops.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Cine.useEffect": ()=>{
            const el = track.current;
            if (!el) return;
            let frame = 0;
            const update = {
                "Cine.useEffect.update": ()=>{
                    frame = 0;
                    const mid = el.scrollLeft + el.clientWidth / 2;
                    let best = 0;
                    let dist = Infinity;
                    Array.from(el.children).forEach({
                        "Cine.useEffect.update": (c, i)=>{
                            const li = c;
                            const d = Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid);
                            if (d < dist) {
                                dist = d;
                                best = i;
                            }
                        }
                    }["Cine.useEffect.update"]);
                    if (best !== activeRef.current) {
                        activeRef.current = best;
                        setActive(best);
                        window.dispatchEvent(new Event(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STOP_MEDIA"]));
                        el.querySelectorAll("video").forEach({
                            "Cine.useEffect.update": (v)=>v.pause()
                        }["Cine.useEffect.update"]);
                    }
                }
            }["Cine.useEffect.update"];
            const onScroll = {
                "Cine.useEffect.onScroll": ()=>{
                    if (!frame) frame = requestAnimationFrame(update);
                }
            }["Cine.useEffect.onScroll"];
            el.addEventListener("scroll", onScroll, {
                passive: true
            });
            return ({
                "Cine.useEffect": ()=>{
                    el.removeEventListener("scroll", onScroll);
                    cancelAnimationFrame(frame);
                }
            })["Cine.useEffect"];
        }
    }["Cine.useEffect"], []);
    // Dragging with a mouse; touch keeps the browser's own swipe.
    const onPointerDown = (e)=>{
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        const el = e.currentTarget;
        drag.current = {
            x: e.clientX,
            left: el.scrollLeft,
            moved: false
        };
    };
    const onPointerMove = (e)=>{
        const d = drag.current;
        if (!d) return;
        const dx = e.clientX - d.x;
        if (!d.moved && Math.abs(dx) > 6) {
            d.moved = true;
            e.currentTarget.dataset.dragging = "true";
            e.currentTarget.setPointerCapture(e.pointerId);
        }
        if (d.moved) e.currentTarget.scrollLeft = d.left - dx;
    };
    const endDrag = (e)=>{
        const d = drag.current;
        drag.current = null;
        if (!d?.moved) return;
        const el = e.currentTarget;
        delete el.dataset.dragging;
        go(activeRef.current);
        // A drag is not a click on the piece under the pointer.
        el.addEventListener("click", (ev)=>ev.stopPropagation(), {
            capture: true,
            once: true
        });
    };
    const item = items[active];
    const pad = (v)=>String(v).padStart(2, "0");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "block cine",
        "aria-labelledby": id,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cine-head",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: id,
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/app/components/cine.tsx",
                                lineNumber: 147,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "cine-lede",
                                children: lede
                            }, void 0, false, {
                                fileName: "[project]/app/components/cine.tsx",
                                lineNumber: 148,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/cine.tsx",
                        lineNumber: 146,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "cine-count tnum",
                        "aria-live": "polite",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sr-only",
                                children: [
                                    pieceLabel,
                                    " ",
                                    active + 1,
                                    " ",
                                    ofLabel,
                                    " ",
                                    n,
                                    ": ",
                                    item?.title
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/cine.tsx",
                                lineNumber: 151,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": "true",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: pad(active + 1)
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/cine.tsx",
                                        lineNumber: 155,
                                        columnNumber: 13
                                    }, this),
                                    " / ",
                                    pad(n)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/cine.tsx",
                                lineNumber: 154,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/cine.tsx",
                        lineNumber: 150,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/cine.tsx",
                lineNumber: 145,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                ref: track,
                className: "cine-track",
                tabIndex: 0,
                "aria-label": title,
                onKeyDown: (e)=>{
                    if (e.key === "ArrowRight") {
                        e.preventDefault();
                        go(active + 1);
                    } else if (e.key === "ArrowLeft") {
                        e.preventDefault();
                        go(active - 1);
                    }
                },
                onPointerDown: onPointerDown,
                onPointerMove: onPointerMove,
                onPointerUp: endDrag,
                onPointerCancel: endDrag,
                children: items.map((it, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: "cine-item",
                        "data-active": i === active,
                        style: {
                            "--ratio": it.ratio
                        },
                        onClickCapture: (e)=>{
                            // A side piece first comes to the centre; only the piece on air plays or opens.
                            if (i !== active) {
                                e.preventDefault();
                                e.stopPropagation();
                                go(i);
                            }
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$media$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WorkTile"], {
                            item: it,
                            labels: labels,
                            sizes: "(max-width: 600px) 86vw, 70vw"
                        }, void 0, false, {
                            fileName: "[project]/app/components/cine.tsx",
                            lineNumber: 194,
                            columnNumber: 13
                        }, this)
                    }, it.id, false, {
                        fileName: "[project]/app/components/cine.tsx",
                        lineNumber: 180,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/app/components/cine.tsx",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            item && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cine-zocalo-wrap",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "cine-zocalo",
                    children: [
                        item.kind && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "cine-zocalo-kind",
                            children: item.kind
                        }, void 0, false, {
                            fileName: "[project]/app/components/cine.tsx",
                            lineNumber: 202,
                            columnNumber: 27
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "cine-zocalo-body",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "cine-zocalo-title",
                                    children: [
                                        item.title,
                                        item.format === "link" && item.url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ArrowIcon"], {}, void 0, false, {
                                            fileName: "[project]/app/components/cine.tsx",
                                            lineNumber: 206,
                                            columnNumber: 56
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/components/cine.tsx",
                                    lineNumber: 204,
                                    columnNumber: 15
                                }, this),
                                item.credits && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "cine-zocalo-credits",
                                    children: item.credits
                                }, void 0, false, {
                                    fileName: "[project]/app/components/cine.tsx",
                                    lineNumber: 208,
                                    columnNumber: 32
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/cine.tsx",
                            lineNumber: 203,
                            columnNumber: 13
                        }, this)
                    ]
                }, item.id, true, {
                    fileName: "[project]/app/components/cine.tsx",
                    lineNumber: 201,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/components/cine.tsx",
                lineNumber: 200,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cine-foot",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "cine-progress",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                width: `${(active + 1) / Math.max(n, 1) * 100}%`
                            }
                        }, void 0, false, {
                            fileName: "[project]/app/components/cine.tsx",
                            lineNumber: 216,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/components/cine.tsx",
                        lineNumber: 215,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        className: "link-arrow",
                        href: allHref,
                        children: [
                            allLabel,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ArrowIcon"], {}, void 0, false, {
                                fileName: "[project]/app/components/cine.tsx",
                                lineNumber: 220,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/cine.tsx",
                        lineNumber: 218,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "cine-btns",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "reel-btn",
                                onClick: ()=>go(active - 1),
                                disabled: active === 0,
                                "aria-label": prev,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ArrowLeftIcon"], {}, void 0, false, {
                                    fileName: "[project]/app/components/cine.tsx",
                                    lineNumber: 224,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/components/cine.tsx",
                                lineNumber: 223,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "reel-btn",
                                onClick: ()=>go(active + 1),
                                disabled: active === n - 1,
                                "aria-label": next,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ArrowRightIcon"], {}, void 0, false, {
                                    fileName: "[project]/app/components/cine.tsx",
                                    lineNumber: 227,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/components/cine.tsx",
                                lineNumber: 226,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/cine.tsx",
                        lineNumber: 222,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/cine.tsx",
                lineNumber: 214,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/cine.tsx",
        lineNumber: 144,
        columnNumber: 5
    }, this);
}
_s(Cine, "YNBISWBx1CfGcGzEPWk0UEc9rnI=");
_c = Cine;
var _c;
__turbopack_context__.k.register(_c, "Cine");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/components/demos.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DemoList",
    ()=>DemoList
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/audio.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/icons.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function DemoList({ demos, labels }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
        className: "index",
        children: demos.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AudioRow, {
                demo: d,
                labels: labels
            }, d.id, false, {
                fileName: "[project]/app/components/demos.tsx",
                lineNumber: 14,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/app/components/demos.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
_c = DemoList;
/* Pressing a row lays her waveform across it and fills it as she speaks. */ function AudioRow({ demo, labels }) {
    _s();
    const { current, playing, time, duration: liveDuration, toggle, seek } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDemoAudio"])();
    const track = {
        id: demo.id,
        src: demo.src
    };
    const isCurrent = current === demo.id;
    const isPlaying = isCurrent && playing;
    const measured = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAudioDuration"])(demo.src);
    const duration = isCurrent && liveDuration || measured || 0;
    const peaks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePeaks"])(demo.src, isCurrent);
    const tNow = isCurrent ? time : 0;
    const progress = duration ? Math.min(1, tNow / duration) : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
        className: "row",
        "data-current": isCurrent,
        "data-playing": isPlaying,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "row-btn",
                onClick: ()=>toggle(track),
                "aria-label": `${isPlaying ? labels.pause : labels.play}: ${demo.title}`,
                children: isPlaying ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PauseIcon"], {}, void 0, false, {
                    fileName: "[project]/app/components/demos.tsx",
                    lineNumber: 40,
                    columnNumber: 22
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlayIcon"], {}, void 0, false, {
                    fileName: "[project]/app/components/demos.tsx",
                    lineNumber: 40,
                    columnNumber: 38
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/components/demos.tsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "row-kind",
                children: demo.kind
            }, void 0, false, {
                fileName: "[project]/app/components/demos.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "row-title",
                children: demo.title
            }, void 0, false, {
                fileName: "[project]/app/components/demos.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "row-credits",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "row-credits-text",
                        children: demo.credits
                    }, void 0, false, {
                        fileName: "[project]/app/components/demos.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "row-wave",
                        children: [
                            peaks && peaks.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: `0 0 ${peaks.length * 4} 32`,
                                preserveAspectRatio: "none",
                                "aria-hidden": "true",
                                children: peaks.map((p, i)=>{
                                    const h = Math.max(3, p * 30);
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                        x: i * 4,
                                        y: (32 - h) / 2,
                                        width: 2.4,
                                        height: h,
                                        className: i < Math.floor(progress * peaks.length) ? "on" : undefined
                                    }, i, false, {
                                        fileName: "[project]/app/components/demos.tsx",
                                        lineNumber: 52,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/app/components/demos.tsx",
                                lineNumber: 48,
                                columnNumber: 13
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 100 32",
                                preserveAspectRatio: "none",
                                "aria-hidden": "true",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                        x: 0,
                                        y: 15,
                                        width: 100,
                                        height: 2
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/demos.tsx",
                                        lineNumber: 65,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                        x: 0,
                                        y: 14,
                                        width: progress * 100,
                                        height: 4,
                                        className: "on"
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/demos.tsx",
                                        lineNumber: 66,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/demos.tsx",
                                lineNumber: 64,
                                columnNumber: 13
                            }, this),
                            isCurrent && duration > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "range",
                                min: 0,
                                max: duration,
                                step: 0.5,
                                value: tNow,
                                onChange: (e)=>seek(track, Number(e.currentTarget.value)),
                                "aria-label": `${labels.seek}: ${demo.title}`,
                                "aria-valuetext": `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTime"])(tNow)} / ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTime"])(duration)}`
                            }, void 0, false, {
                                fileName: "[project]/app/components/demos.tsx",
                                lineNumber: 70,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/demos.tsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/demos.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "row-len tnum",
                children: isCurrent ? `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTime"])(tNow)} / ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTime"])(duration)}` : duration ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatTime"])(duration) : " "
            }, void 0, false, {
                fileName: "[project]/app/components/demos.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/demos.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_s(AudioRow, "giLZvG2NOvcC9zBltcc7TrRGCtk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDemoAudio"],
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAudioDuration"],
        __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePeaks"]
    ];
});
_c1 = AudioRow;
var _c, _c1;
__turbopack_context__.k.register(_c, "DemoList");
__turbopack_context__.k.register(_c1, "AudioRow");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/components/en-escena.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EnEscena",
    ()=>EnEscena
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function EnEscena({ selector }) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnEscena.useEffect": ()=>{
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const io = new IntersectionObserver({
                "EnEscena.useEffect": (entries)=>{
                    for (const e of entries){
                        if (!e.isIntersecting) continue;
                        e.target.dataset.escena = "on";
                        io.unobserve(e.target);
                    }
                }
            }["EnEscena.useEffect"], {
                rootMargin: "0px 0px -12% 0px"
            });
            for (const el of document.querySelectorAll(selector)){
                if (el.getBoundingClientRect().top < window.innerHeight * 0.88) continue;
                el.dataset.escena = "off";
                io.observe(el);
            }
            return ({
                "EnEscena.useEffect": ()=>io.disconnect()
            })["EnEscena.useEffect"];
        }
    }["EnEscena.useEffect"], [
        selector
    ]);
    return null;
}
_s(EnEscena, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = EnEscena;
var _c;
__turbopack_context__.k.register(_c, "EnEscena");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/components/encuadre.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Encuadre",
    ()=>Encuadre
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
const FPS = 25;
const two = (n)=>String(n).padStart(2, "0");
const timecode = (ms)=>{
    const f = Math.floor(ms / 1000 * FPS);
    return `${two(Math.floor(f / (FPS * 3600)))}:${two(Math.floor(f / (FPS * 60)) % 60)}:${two(Math.floor(f / FPS) % 60)}:${two(f % FPS)}`;
};
function Encuadre({ className, labelledBy, children }) {
    _s();
    const root = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const clock = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Encuadre.useEffect": ()=>{
            const el = root.current;
            if (!el) return;
            const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let frame = 0;
            let started = 0;
            let shown = 0; // ms already recorded before the section last left the screen
            const tick = {
                "Encuadre.useEffect.tick": (now)=>{
                    if (clock.current) clock.current.textContent = timecode(shown + now - started);
                    frame = requestAnimationFrame(tick);
                }
            }["Encuadre.useEffect.tick"];
            const io = new IntersectionObserver({
                "Encuadre.useEffect": ([entry])=>{
                    if (entry.isIntersecting) {
                        el.classList.add("is-live");
                        if (still || frame) return;
                        started = performance.now();
                        frame = requestAnimationFrame(tick);
                    } else if (frame) {
                        cancelAnimationFrame(frame);
                        frame = 0;
                        shown += performance.now() - started;
                    }
                }
            }["Encuadre.useEffect"], {
                threshold: 0.2
            });
            io.observe(el);
            return ({
                "Encuadre.useEffect": ()=>{
                    io.disconnect();
                    cancelAnimationFrame(frame);
                }
            })["Encuadre.useEffect"];
        }
    }["Encuadre.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: root,
        className: `${className} encuadre`,
        "aria-labelledby": labelledBy,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "encuadre-visor",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "encuadre-esquina encuadre-esquina--ai"
                    }, void 0, false, {
                        fileName: "[project]/app/components/encuadre.tsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "encuadre-esquina encuadre-esquina--ad"
                    }, void 0, false, {
                        fileName: "[project]/app/components/encuadre.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "encuadre-esquina encuadre-esquina--bi"
                    }, void 0, false, {
                        fileName: "[project]/app/components/encuadre.tsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "encuadre-esquina encuadre-esquina--bd"
                    }, void 0, false, {
                        fileName: "[project]/app/components/encuadre.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "encuadre-rec",
                        children: "REC"
                    }, void 0, false, {
                        fileName: "[project]/app/components/encuadre.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "encuadre-tc",
                        ref: clock,
                        children: "00:00:00:00"
                    }, void 0, false, {
                        fileName: "[project]/app/components/encuadre.tsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "encuadre-audio",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "encuadre-vumetro",
                                children: Array.from({
                                    length: 6
                                }, (_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        style: {
                                            "--i": i
                                        }
                                    }, i, false, {
                                        fileName: "[project]/app/components/encuadre.tsx",
                                        lineNumber: 76,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/components/encuadre.tsx",
                                lineNumber: 74,
                                columnNumber: 11
                            }, this),
                            "Audio"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/encuadre.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "encuadre-idiomas",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "ES"
                            }, void 0, false, {
                                fileName: "[project]/app/components/encuadre.tsx",
                                lineNumber: 82,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "EN"
                            }, void 0, false, {
                                fileName: "[project]/app/components/encuadre.tsx",
                                lineNumber: 83,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/encuadre.tsx",
                        lineNumber: 81,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/encuadre.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/encuadre.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
_s(Encuadre, "IUsbLr4JcnZHEqfNa/QUUvbeScA=");
_c = Encuadre;
var _c;
__turbopack_context__.k.register(_c, "Encuadre");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/components/hero-video.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HeroVideo",
    ()=>HeroVideo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function HeroVideo({ src, poster }) {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeroVideo.useEffect": ()=>{
            const v = ref.current;
            if (!v) return;
            const still = window.matchMedia("(prefers-reduced-motion: reduce)");
            const apply = {
                "HeroVideo.useEffect.apply": ()=>still.matches ? v.pause() : v.play().catch({
                        "HeroVideo.useEffect.apply": ()=>{}
                    }["HeroVideo.useEffect.apply"])
            }["HeroVideo.useEffect.apply"];
            apply();
            still.addEventListener("change", apply);
            return ({
                "HeroVideo.useEffect": ()=>still.removeEventListener("change", apply)
            })["HeroVideo.useEffect"];
        }
    }["HeroVideo.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
        ref: ref,
        className: "portada-video",
        src: src,
        poster: poster,
        muted: true,
        loop: true,
        playsInline: true,
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/app/components/hero-video.tsx",
        lineNumber: 17,
        columnNumber: 10
    }, this);
}
_s(HeroVideo, "8uVE59eA/r6b92xF80p7sH8rXLk=");
_c = HeroVideo;
var _c;
__turbopack_context__.k.register(_c, "HeroVideo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/components/media.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TileGrid",
    ()=>TileGrid,
    "WorkTile",
    ()=>WorkTile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/audio.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/icons.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$sanity$2d$image$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/sanity-image.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
/** Pause every other player before one starts: one thing sounds at a time. */ function silenceOthers(except) {
    window.dispatchEvent(new Event(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STOP_MEDIA"]));
    document.querySelectorAll("video").forEach((v)=>v !== except && v.pause());
}
function WorkTile({ item, labels, sizes, showArea = false }) {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const video = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const playable = item.format === "video" ? !!item.videoUrl : item.format === "youtube" ? !!item.youtube : false;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WorkTile.useEffect": ()=>{
            if (!open) return;
            const close = {
                "WorkTile.useEffect.close": ()=>item.format === "youtube" && setOpen(false)
            }["WorkTile.useEffect.close"];
            window.addEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STOP_MEDIA"], close);
            return ({
                "WorkTile.useEffect": ()=>window.removeEventListener(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$audio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STOP_MEDIA"], close)
            })["WorkTile.useEffect"];
        }
    }["WorkTile.useEffect"], [
        open,
        item.format
    ]);
    const media = item.image ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$sanity$2d$image$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SanityImg"], {
        image: item.image,
        alt: item.imageAlt,
        sizes: sizes,
        fill: true
    }, void 0, false, {
        fileName: "[project]/app/components/media.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this) : item.poster ? // eslint-disable-next-line @next/next/no-img-element -- YouTube's own thumbnail, served by YouTube
    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: item.poster,
        alt: item.imageAlt,
        loading: "lazy",
        className: "tile-img"
    }, void 0, false, {
        fileName: "[project]/app/components/media.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this) : null;
    const credits = [
        showArea ? item.kind : "",
        item.credits
    ].filter(Boolean).join(" · ");
    const isLink = item.format === "link" && !!item.url;
    const captionText = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "tile-title",
                children: [
                    item.title,
                    isLink && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ArrowIcon"], {}, void 0, false, {
                        fileName: "[project]/app/components/media.tsx",
                        lineNumber: 59,
                        columnNumber: 20
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/media.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            credits && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "tile-credits",
                children: credits
            }, void 0, false, {
                fileName: "[project]/app/components/media.tsx",
                lineNumber: 61,
                columnNumber: 19
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/media.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
    if (isLink) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
            className: "tile tile--link",
            style: {
                "--ratio": item.ratio
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                className: "tile-link",
                href: item.url,
                target: "_blank",
                rel: "noreferrer",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "tile-media",
                        children: [
                            media,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "sr-only",
                                children: [
                                    labels.open,
                                    ":"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/media.tsx",
                                lineNumber: 71,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/media.tsx",
                        lineNumber: 69,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "tile-caption",
                        children: captionText
                    }, void 0, false, {
                        fileName: "[project]/app/components/media.tsx",
                        lineNumber: 73,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/media.tsx",
                lineNumber: 68,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/app/components/media.tsx",
            lineNumber: 67,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
        className: "tile",
        "data-open": open,
        style: {
            "--ratio": item.ratio
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "tile-media",
                children: [
                    open && item.format === "video" && item.videoUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                        ref: video,
                        src: item.videoUrl,
                        poster: item.poster ?? undefined,
                        controls: true,
                        autoPlay: true,
                        playsInline: true,
                        onPlay: ()=>silenceOthers(video.current),
                        "aria-label": item.title
                    }, void 0, false, {
                        fileName: "[project]/app/components/media.tsx",
                        lineNumber: 83,
                        columnNumber: 11
                    }, this) : open && item.youtube ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                        src: `https://www.youtube-nocookie.com/embed/${item.youtube}?autoplay=1&rel=0`,
                        title: item.title,
                        allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
                        allowFullScreen: true
                    }, void 0, false, {
                        fileName: "[project]/app/components/media.tsx",
                        lineNumber: 94,
                        columnNumber: 11
                    }, this) : media,
                    playable && !open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "tile-play",
                        onClick: ()=>{
                            silenceOthers();
                            setOpen(true);
                        },
                        "aria-label": `${labels.play}: ${item.title}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlayIcon"], {}, void 0, false, {
                            fileName: "[project]/app/components/media.tsx",
                            lineNumber: 113,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/components/media.tsx",
                        lineNumber: 104,
                        columnNumber: 11
                    }, this),
                    open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "tile-close",
                        onClick: ()=>setOpen(false),
                        "aria-label": labels.close,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CloseIcon"], {}, void 0, false, {
                            fileName: "[project]/app/components/media.tsx",
                            lineNumber: 118,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/components/media.tsx",
                        lineNumber: 117,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/media.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                className: "tile-caption",
                children: captionText
            }, void 0, false, {
                fileName: "[project]/app/components/media.tsx",
                lineNumber: 122,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/media.tsx",
        lineNumber: 80,
        columnNumber: 5
    }, this);
}
_s(WorkTile, "1XmU/gRYwb09y7Dn/HUb9A5SxOY=");
_c = WorkTile;
function TileGrid({ items, labels, showArea = false }) {
    // The track follows the work on hand: two pieces fill two columns instead of leaving a gap.
    const cols = Math.min(items.length, 3);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
        className: "tile-grid",
        "data-cols": cols,
        children: items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WorkTile, {
                    item: item,
                    labels: labels,
                    sizes: cols === 1 ? "(max-width: 900px) 92vw, 60vw" : "(max-width: 600px) 92vw, (max-width: 1100px) 46vw, 30vw",
                    showArea: showArea
                }, void 0, false, {
                    fileName: "[project]/app/components/media.tsx",
                    lineNumber: 135,
                    columnNumber: 11
                }, this)
            }, item.id, false, {
                fileName: "[project]/app/components/media.tsx",
                lineNumber: 134,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/app/components/media.tsx",
        lineNumber: 132,
        columnNumber: 5
    }, this);
}
_c1 = TileGrid;
var _c, _c1;
__turbopack_context__.k.register(_c, "WorkTile");
__turbopack_context__.k.register(_c1, "TileGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/components/portada-capas.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PortadaCapas",
    ()=>PortadaCapas
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$portada$2d$capas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/content/portada-capas.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
/** The stage is a little wider than the cover so the background can sink without showing its edge. */ const SIZES = "(orientation: portrait) 150vw, 104vw";
const STILL = "(prefers-reduced-motion: reduce)";
const motionAllowed = ()=>!window.matchMedia(STILL).matches;
const watchMotion = (onChange)=>{
    const query = window.matchMedia(STILL);
    query.addEventListener("change", onChange);
    return ()=>query.removeEventListener("change", onChange);
};
function PortadaCapas({ base, outline, focal }) {
    _s();
    const mounted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])(watchMotion, motionAllowed, {
        "PortadaCapas.useSyncExternalStore[mounted]": ()=>false
    }["PortadaCapas.useSyncExternalStore[mounted]"]);
    const [loaded, setLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const deep = mounted && loaded >= 2;
    const onLoad = ()=>setLoaded((n)=>n + 1);
    const style = {
        "--fx": focal.x,
        "--fy": focal.y,
        "--ratio": __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$portada$2d$capas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["portadaCapas"].width / __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$portada$2d$capas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["portadaCapas"].height
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: deep ? "portada-stage is-deep" : "portada-stage",
        style: style,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "capa capa--fondo",
                children: [
                    base,
                    mounted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        className: "capa-img",
                        src: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$portada$2d$capas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["portadaCapas"].fondo,
                        alt: "",
                        fill: true,
                        sizes: SIZES,
                        onLoad: onLoad
                    }, void 0, false, {
                        fileName: "[project]/app/components/portada-capas.tsx",
                        lineNumber: 48,
                        columnNumber: 21
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/portada-capas.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "capa capa--figura",
                children: [
                    mounted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                        className: "capa-img",
                        src: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$portada$2d$capas$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["portadaCapas"].figura,
                        alt: "",
                        fill: true,
                        sizes: SIZES,
                        onLoad: onLoad
                    }, void 0, false, {
                        fileName: "[project]/app/components/portada-capas.tsx",
                        lineNumber: 51,
                        columnNumber: 21
                    }, this),
                    outline
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/portada-capas.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/portada-capas.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
_s(PortadaCapas, "svbDNQocCk34zH63PXSN/so3dtI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
_c = PortadaCapas;
var _c;
__turbopack_context__.k.register(_c, "PortadaCapas");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/components/sanity-image.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SanityImg",
    ()=>SanityImg
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$sanity$2f$lib$2f$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/sanity/lib/image.ts [app-client] (ecmascript)");
"use client";
;
;
;
function SanityImg({ image, alt, sizes, fill, preload, className }) {
    const { width, height } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$sanity$2f$lib$2f$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["imageSize"])(image);
    const loader = ({ width: w, quality })=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$sanity$2f$lib$2f$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["imageUrl"])(image).width(w).quality(quality ?? 78).url();
    const common = {
        loader,
        src: (0, __TURBOPACK__imported__module__$5b$project$5d2f$sanity$2f$lib$2f$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["imageUrl"])(image).url(),
        alt,
        sizes,
        preload,
        className
    };
    return fill ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
        ...common,
        fill: true,
        style: {
            objectFit: "cover",
            objectPosition: (0, __TURBOPACK__imported__module__$5b$project$5d2f$sanity$2f$lib$2f$image$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["focalPoint"])(image)
        }
    }, void 0, false, {
        fileName: "[project]/app/components/sanity-image.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
        ...common,
        width: width,
        height: height
    }, void 0, false, {
        fileName: "[project]/app/components/sanity-image.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
_c = SanityImg;
var _c;
__turbopack_context__.k.register(_c, "SanityImg");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/content/portada-capas.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Generated by scripts/portada-capas.mjs. Do not edit by hand: rerun the script for a new cover.
/**
 * The cover split into depth layers. They exist for one photo only: the Sanity asset below.
 * When Rocío uploads a different cover, the home falls back to the still photo until it is cut again.
 */ __turbopack_context__.s([
    "portadaCapas",
    ()=>portadaCapas,
    "portadaContorno",
    ()=>portadaContorno
]);
const portadaCapas = {
    asset: "image-7f7127dcb739263b03ca79ec25094bc8e43f22d9-1365x2048-jpg",
    width: 1365,
    height: 2048,
    fondo: "/media/portada/fondo.webp",
    figura: "/media/portada/figura.webp"
};
const portadaContorno = [
    "M793 472.5C789 472.6 776.7 472.3 769 473.2C761.3 474 753.2 475.4 747 477.5C740.8 479.7 737.8 482.2 732 486.2C726.2 490.3 719.3 494 712 501.8C704.7 509.6 693.7 524.8 688.5 533C683.3 541.2 683.2 544.2 680.8 551C678.4 557.8 675 562.5 674.1 574C673.2 585.5 673.7 606.3 675.5 620C677.2 633.7 683.7 648 684.8 656C685.8 664 683.5 663 681.6 668C679.8 673 675.6 679.8 673.7 686C671.8 692.2 669.6 696.3 670.1 705C670.6 713.7 675.5 726.7 676.5 738C677.6 749.3 674.9 764.9 676.2 772.9C677.4 780.9 682 781.2 683.9 786C685.8 790.8 687.6 794.5 687.5 802C687.3 809.5 685.4 821.2 683.2 831C680.9 840.8 675.9 853.5 674.2 861C672.6 868.5 674.8 868.5 673.3 876C671.8 883.5 666.7 899.7 665.2 906C663.7 912.3 664.1 910.5 664.4 914C664.7 917.5 664.6 921 666.8 927C669.1 933 675.5 941.7 677.6 950C679.7 958.3 678.6 969 679.4 977C680.2 985 682.2 993.2 682.6 998C683 1002.8 682.4 1003.9 681.9 1006C681.4 1008.1 685.8 1006.2 679.5 1010.5C673.1 1014.9 652.3 1026.7 644 1032.2C635.7 1037.6 633.6 1039.4 629.5 1043.1C625.5 1046.7 623.4 1050.3 619.6 1054C615.8 1057.7 609.8 1062.9 606.7 1065C603.6 1067.1 602.4 1066.6 601 1066.8C599.6 1066.9 599.3 1066.6 598.2 1065.8C597 1065.1 596.6 1066 594.3 1062C592.1 1058 589.1 1049.7 584.6 1042C580.1 1034.3 572.6 1023.2 567.2 1016C561.7 1008.8 558.7 1005.8 552 999C545.3 992.2 534.8 981.6 527 975.2C519.2 968.8 515.2 965.9 505 960.6C494.8 955.3 473.5 946.6 466 943.6C458.5 940.7 461.8 942.8 460 943C458.2 943.2 456.6 944.1 455.2 945.1C453.7 946.1 452.5 947.1 451.5 949.1C450.4 951.1 450 955.6 449.1 957.2C448.1 958.9 447.7 959.1 445.8 958.9C444 958.8 442.1 958.4 438 956.5C433.9 954.5 426.5 949.7 421 947.1C415.5 944.5 409.2 942.1 405 940.8C400.8 939.6 399.3 939.6 396 939.6C392.7 939.6 387.6 940.3 385 940.9C382.4 941.5 381.6 942.1 380.3 943.1C379 944.1 377.7 944.4 377.1 947.1C376.5 949.7 377 956.4 376.6 959C376.3 961.6 378 962 374.9 962.9C371.8 963.9 361.7 963.7 358 964.6C354.3 965.5 354.1 966.9 352.8 968.5C351.4 970 350.1 971.6 349.8 974C349.6 976.4 349.1 978.3 351.3 983C353.6 987.7 360.9 997.7 363.3 1002C365.7 1006.3 365.4 1007 365.5 1009C365.5 1011 365.2 1011.9 363.5 1014.2C361.7 1016.6 356.8 1020.4 355 1023.1C353.2 1025.7 352.9 1028 352.6 1030C352.3 1032 351.9 1031.7 353.3 1035C354.7 1038.3 359.3 1046.3 360.8 1050C362.3 1053.7 362.3 1054.2 362.4 1057C362.4 1059.8 362.5 1063.1 361.1 1066.6C359.7 1070.1 355.2 1074.8 354.1 1078C353 1081.2 353.1 1082.3 354.5 1086C356 1089.7 358.4 1095.1 362.7 1100C367 1104.9 376.1 1110.7 380.5 1115.4C385 1120.1 384.4 1116.9 389.4 1128C394.4 1139.1 405.4 1169.7 410.5 1182C415.5 1194.3 412.9 1189.8 419.8 1202C426.6 1214.2 446.5 1241.3 451.4 1255C456.3 1268.7 450.9 1276.3 449.2 1283.9C447.4 1291.6 443.4 1293.7 441 1301C438.6 1308.3 435.7 1321.8 434.8 1328C433.9 1334.2 434.4 1333.3 435.6 1338C436.9 1342.7 439.9 1347.2 442.2 1356C444.5 1364.8 448.4 1382 449.4 1391C450.4 1400 447.8 1399.8 448.2 1410C448.5 1420.2 449.9 1443.2 451.4 1452C452.8 1460.8 454.5 1456.6 456.8 1463.1C459.2 1469.6 463 1484 465.6 1491C468.2 1498 467.7 1497.7 472.3 1504.8C477 1512 490.1 1523.6 493.5 1534C497 1544.4 492.7 1559.5 493.2 1567C493.7 1574.5 494.5 1575.6 496.6 1579C498.7 1582.4 496.3 1581.7 506 1587.5C515.7 1593.2 546 1608.5 554.8 1613.6C563.7 1618.7 558 1616.8 558.8 1618.2C559.7 1619.6 561.3 1612.7 560.1 1622C558.9 1631.3 554.5 1661.8 551.6 1674C548.7 1686.2 545.2 1687.3 542.7 1695C540.1 1702.7 537.8 1710.3 536.3 1720C534.8 1729.7 536.1 1737.2 533.7 1753C531.3 1768.8 525.4 1800.5 522 1815C518.6 1829.5 516 1831.3 513.5 1840C511 1848.7 508.2 1860.8 507 1867C505.8 1873.2 506.1 1872.5 506.4 1877C506.7 1881.5 511 1878.7 509 1894C507 1909.3 497.3 1948.7 494.5 1969C491.8 1989.3 493.4 2004 492.4 2016C491.4 2028 489.2 2036.8 488.6 2041",
    "M793 472.5C804.3 474.1 846 479.5 861 482C876 484.5 873.2 484.2 883 487.3C892.8 490.4 903.3 493.4 920 500.5C936.7 507.6 967.9 521.5 983 529.8C998.1 538.2 1003.3 544 1010.8 550.8C1018.4 557.7 1023.1 564 1028.2 571C1033.2 578 1037.5 585.3 1041.3 593C1045.1 600.7 1047.6 607.3 1050.8 617C1054 626.7 1056 633.5 1060.5 651C1065.1 668.5 1074.9 707.7 1077.8 722C1080.8 736.3 1076.5 724 1078.5 737C1080.4 750 1087.3 785.2 1089.5 800C1091.8 814.8 1088.9 808.5 1092.1 826C1095.3 843.5 1105.5 891.1 1108.7 905C1111.9 918.9 1109.5 908.1 1111.4 909.7C1113.3 911.3 1118.2 912.8 1120.2 914.5C1122.2 916.3 1123 918.1 1123.3 920C1123.6 921.9 1123.8 922.4 1122 925.8C1120.2 929.1 1114.3 936.3 1112.6 940C1110.9 943.7 1109.8 943.7 1111.7 948C1113.6 952.3 1119.7 960.9 1124.1 965.9C1128.5 971 1133.9 973.8 1138.2 978.3C1142.4 982.8 1146.5 988.1 1149.8 993C1153.2 997.9 1155.5 1001.8 1158.2 1008C1160.8 1014.2 1164 1021.5 1166 1030C1168 1038.5 1169.4 1048.3 1170 1059C1170.6 1069.7 1168.2 1083.7 1169.4 1094C1170.6 1104.3 1175.7 1114.3 1177.4 1121C1179.1 1127.7 1179.4 1131 1179.7 1134C1180 1137 1180.2 1136 1179.3 1139C1178.4 1142 1175.6 1147.2 1174.5 1152C1173.4 1156.8 1173.1 1163.7 1172.8 1168C1172.5 1172.3 1172.1 1172.2 1172.7 1178C1173.3 1183.8 1176 1198 1176.5 1203C1177 1208 1177.1 1202 1175.7 1208C1174.3 1214 1170.9 1230.7 1168.1 1239C1165.3 1247.3 1161.1 1252.7 1158.8 1258C1156.5 1263.3 1156.7 1266.5 1154.4 1271C1152.1 1275.5 1147.1 1280.7 1145 1285C1142.9 1289.3 1143.4 1293 1141.5 1296.7C1139.7 1300.4 1135.8 1303.3 1133.7 1307.2C1131.5 1311 1132.2 1312.5 1128.6 1320C1125 1327.5 1116.9 1341.2 1112.2 1352C1107.6 1362.8 1103.6 1377.8 1100.6 1384.8C1097.7 1391.9 1096.5 1390.4 1094.6 1394.1C1092.8 1397.8 1091.4 1403 1089.5 1407C1087.7 1411 1085.1 1409.7 1083.3 1418C1081.5 1426.3 1081.9 1446.5 1078.9 1456.8C1076 1467.2 1070.3 1469.1 1065.7 1480C1061.1 1490.9 1054.9 1509.7 1051.5 1522C1048 1534.3 1045.9 1546 1045 1554C1044.1 1562 1046.2 1564.7 1046.2 1570C1046.3 1575.3 1045.8 1581 1045.2 1586C1044.6 1591 1041.7 1594.3 1042.5 1600C1043.4 1605.7 1049.9 1614 1050.2 1620C1050.6 1626 1045.6 1631.2 1044.7 1636C1043.7 1640.8 1043.7 1642.3 1044.5 1649C1045.4 1655.7 1046.1 1660.7 1049.8 1676C1053.6 1691.3 1063.3 1724.8 1067 1741C1070.7 1757.2 1071.2 1765.2 1072 1773C1072.8 1780.8 1073 1780.3 1071.6 1788C1070.3 1795.7 1065.3 1811.5 1063.8 1819C1062.4 1826.5 1062.5 1817 1063 1833C1063.5 1849 1065.5 1894.2 1067 1915C1068.5 1935.8 1071.2 1945.2 1071.9 1958C1072.7 1970.8 1070.7 1981.3 1071.4 1992C1072.1 2002.7 1075.3 2015 1076 2022C1076.7 2029 1076.2 2030.8 1075.8 2034C1075.5 2037.2 1074.3 2039.8 1074 2041"
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/@sanity/image-url/lib/_chunks-es/compat.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ImageUrlBuilderImpl",
    ()=>ImageUrlBuilderImpl,
    "constructNewOptions",
    ()=>constructNewOptions,
    "createBuilder",
    ()=>createBuilder,
    "createImageUrlBuilder",
    ()=>createImageUrlBuilder,
    "defineDeprecated",
    ()=>defineDeprecated,
    "urlForImage",
    ()=>urlForImage
]);
const example = "image-Tb9Ew8CXIwaY6R1kjMvI0uRR-2000x3000-jpg";
function parseAssetId(ref) {
    const [, id, dimensionString, format] = ref.split("-");
    if (!id || !dimensionString || !format) throw new Error(`Malformed asset _ref '${ref}'. Expected an id like "${example}".`);
    const [imgWidthStr, imgHeightStr] = dimensionString.split("x"), width = +imgWidthStr, height = +imgHeightStr;
    if (!(isFinite(width) && isFinite(height))) throw new Error(`Malformed asset _ref '${ref}'. Expected an id like "${example}".`);
    return {
        id,
        width,
        height,
        format
    };
}
const isRef = (src)=>{
    const source = src;
    return source ? typeof source._ref == "string" : !1;
}, isAsset = (src)=>{
    const source = src;
    return source ? typeof source._id == "string" : !1;
}, isAssetStub = (src)=>{
    const source = src;
    return source && source.asset ? typeof source.asset.url == "string" : !1;
}, isInProgressUpload = (src)=>{
    if (typeof src == "object" && src !== null) {
        const obj = src;
        return obj._upload && (!obj.asset || !obj.asset._ref);
    }
    return !1;
};
function parseSource(source) {
    if (!source) return null;
    let image;
    if (typeof source == "string" && isUrl(source)) image = {
        asset: {
            _ref: urlToId(source)
        }
    };
    else if (typeof source == "string") image = {
        asset: {
            _ref: source
        }
    };
    else if (isRef(source)) image = {
        asset: source
    };
    else if (isAsset(source)) image = {
        asset: {
            _ref: source._id || ""
        }
    };
    else if (isAssetStub(source)) image = {
        asset: {
            _ref: urlToId(source.asset.url)
        }
    };
    else if (typeof source.asset == "object") image = {
        ...source
    };
    else return null;
    const img = source;
    return img.crop && (image.crop = img.crop), img.hotspot && (image.hotspot = img.hotspot), applyDefaults(image);
}
function isUrl(url) {
    return /^https?:\/\//.test(`${url}`);
}
function urlToId(url) {
    return `image-${url.split("/").slice(-1)[0]}`.replace(/\.([a-z]+)$/, "-$1");
}
function applyDefaults(image) {
    if (image.crop && image.hotspot) return image;
    const result = {
        ...image
    };
    return result.crop || (result.crop = {
        left: 0,
        top: 0,
        bottom: 0,
        right: 0
    }), result.hotspot || (result.hotspot = {
        x: 0.5,
        y: 0.5,
        height: 1,
        width: 1
    }), result;
}
const SPEC_NAME_TO_URL_NAME_MAPPINGS = [
    [
        "width",
        "w"
    ],
    [
        "height",
        "h"
    ],
    [
        "format",
        "fm"
    ],
    [
        "download",
        "dl"
    ],
    [
        "blur",
        "blur"
    ],
    [
        "sharpen",
        "sharp"
    ],
    [
        "invert",
        "invert"
    ],
    [
        "orientation",
        "or"
    ],
    [
        "minHeight",
        "min-h"
    ],
    [
        "maxHeight",
        "max-h"
    ],
    [
        "minWidth",
        "min-w"
    ],
    [
        "maxWidth",
        "max-w"
    ],
    [
        "quality",
        "q"
    ],
    [
        "fit",
        "fit"
    ],
    [
        "crop",
        "crop"
    ],
    [
        "saturation",
        "sat"
    ],
    [
        "auto",
        "auto"
    ],
    [
        "dpr",
        "dpr"
    ],
    [
        "pad",
        "pad"
    ],
    [
        "frame",
        "frame"
    ]
];
function urlForImage(options) {
    let spec = {
        ...options || {}
    };
    const source = spec.source;
    delete spec.source;
    const image = parseSource(source);
    if (!image) {
        if (source && isInProgressUpload(source)) return "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8HwQACfsD/QNViZkAAAAASUVORK5CYII=";
        throw new Error(`Unable to resolve image URL from source (${JSON.stringify(source)})`);
    }
    const id = image.asset._ref || image.asset._id || "", asset = parseAssetId(id), cropLeft = Math.round(image.crop.left * asset.width), cropTop = Math.round(image.crop.top * asset.height), crop = {
        left: cropLeft,
        top: cropTop,
        width: Math.round(asset.width - image.crop.right * asset.width - cropLeft),
        height: Math.round(asset.height - image.crop.bottom * asset.height - cropTop)
    }, hotSpotVerticalRadius = image.hotspot.height * asset.height / 2, hotSpotHorizontalRadius = image.hotspot.width * asset.width / 2, hotSpotCenterX = image.hotspot.x * asset.width, hotSpotCenterY = image.hotspot.y * asset.height, hotspot = {
        left: hotSpotCenterX - hotSpotHorizontalRadius,
        top: hotSpotCenterY - hotSpotVerticalRadius,
        right: hotSpotCenterX + hotSpotHorizontalRadius,
        bottom: hotSpotCenterY + hotSpotVerticalRadius
    };
    return spec.rect || spec.focalPoint || spec.ignoreImageParams || spec.crop || (spec = {
        ...spec,
        ...fit({
            crop,
            hotspot
        }, spec)
    }), specToImageUrl({
        ...spec,
        asset
    });
}
function specToImageUrl(spec) {
    const cdnUrl = (spec.baseUrl || "https://cdn.sanity.io").replace(/\/+$/, ""), vanityStub = spec.vanityName ? `/${spec.vanityName}` : "", filename = `${spec.asset.id}-${spec.asset.width}x${spec.asset.height}.${spec.asset.format}${vanityStub}`;
    let baseUrl;
    spec.mediaLibraryId ? baseUrl = `${cdnUrl}/media-libraries/${spec.mediaLibraryId}/images/${filename}` : spec.canvasId ? baseUrl = `${cdnUrl}/images/canvases/${spec.canvasId}/${filename}` : baseUrl = `${cdnUrl}/images/${spec.projectId}/${spec.dataset}/${filename}`;
    const params = [];
    if (spec.rect) {
        const { left, top, width, height } = spec.rect;
        (left !== 0 || top !== 0 || height !== spec.asset.height || width !== spec.asset.width) && params.push(`rect=${left},${top},${width},${height}`);
    }
    spec.bg && params.push(`bg=${spec.bg}`), spec.focalPoint && (params.push(`fp-x=${spec.focalPoint.x}`), params.push(`fp-y=${spec.focalPoint.y}`));
    const flip = [
        spec.flipHorizontal && "h",
        spec.flipVertical && "v"
    ].filter(Boolean).join("");
    return flip && params.push(`flip=${flip}`), SPEC_NAME_TO_URL_NAME_MAPPINGS.forEach((mapping)=>{
        const [specName, param] = mapping;
        typeof spec[specName] < "u" ? params.push(`${param}=${encodeURIComponent(spec[specName])}`) : typeof spec[param] < "u" && params.push(`${param}=${encodeURIComponent(spec[param])}`);
    }), params.length === 0 ? baseUrl : `${baseUrl}?${params.join("&")}`;
}
function fit(source, spec) {
    let cropRect;
    const imgWidth = spec.width, imgHeight = spec.height;
    if (!(imgWidth && imgHeight)) return {
        width: imgWidth,
        height: imgHeight,
        rect: source.crop
    };
    const crop = source.crop, hotspot = source.hotspot, desiredAspectRatio = imgWidth / imgHeight;
    if (crop.width / crop.height > desiredAspectRatio) {
        const height = Math.round(crop.height), width = Math.round(height * desiredAspectRatio), top = Math.max(0, Math.round(crop.top)), hotspotXCenter = Math.round((hotspot.right - hotspot.left) / 2 + hotspot.left);
        let left = Math.max(0, Math.round(hotspotXCenter - width / 2));
        left < crop.left ? left = crop.left : left + width > crop.left + crop.width && (left = crop.left + crop.width - width), cropRect = {
            left,
            top,
            width,
            height
        };
    } else {
        const width = crop.width, height = Math.round(width / desiredAspectRatio), left = Math.max(0, Math.round(crop.left)), hotspotYCenter = Math.round((hotspot.bottom - hotspot.top) / 2 + hotspot.top);
        let top = Math.max(0, Math.round(hotspotYCenter - height / 2));
        top < crop.top ? top = crop.top : top + height > crop.top + crop.height && (top = crop.top + crop.height - height), cropRect = {
            left,
            top,
            width,
            height
        };
    }
    return {
        width: imgWidth,
        height: imgHeight,
        rect: cropRect
    };
}
const validFits = [
    "clip",
    "crop",
    "fill",
    "fillmax",
    "max",
    "scale",
    "min"
], validCrops = [
    "top",
    "bottom",
    "left",
    "right",
    "center",
    "focalpoint",
    "entropy"
], validAutoModes = [
    "format"
];
function isSanityModernClientLike(client) {
    return client && "config" in client ? typeof client.config == "function" : !1;
}
function isSanityClientLike(client) {
    return client && "clientConfig" in client ? typeof client.clientConfig == "object" : !1;
}
function clientConfigToOptions(config) {
    const { apiHost: apiUrl, projectId, dataset } = config, baseOptions = {
        baseUrl: (apiUrl || "https://api.sanity.io").replace(/^https:\/\/api\./, "https://cdn.")
    }, resource = config.resource ?? config["~experimental_resource"];
    if (resource?.type === "media-library") {
        if (typeof resource.id != "string" || resource.id.length === 0) throw new Error('Media library clients must include an id in "resource"');
        return {
            ...baseOptions,
            mediaLibraryId: resource.id
        };
    }
    if (resource?.type === "canvas") {
        if (typeof resource.id != "string" || resource.id.length === 0) throw new Error('Canvas clients must include an id in "resource"');
        return {
            ...baseOptions,
            canvasId: resource.id
        };
    }
    if (resource?.type === "dataset") {
        if (typeof resource.id != "string" || resource.id.length === 0) throw new Error('Dataset clients must include an id in "resource"');
        const [resourceProjectId, resourceDataset] = resource.id.split(".");
        if (!resourceProjectId || !resourceDataset) throw new Error('Dataset resource id must be in the format "projectId.dataset", got: ' + resource.id);
        return {
            ...baseOptions,
            projectId: resourceProjectId,
            dataset: resourceDataset
        };
    }
    return {
        ...baseOptions,
        projectId,
        dataset
    };
}
function rewriteSpecName(key) {
    const specs = SPEC_NAME_TO_URL_NAME_MAPPINGS;
    for (const entry of specs){
        const [specName, param] = entry;
        if (key === specName || key === param) return specName;
    }
    return key;
}
function getOptions(_options) {
    let options = {};
    return isSanityModernClientLike(_options) ? options = clientConfigToOptions(_options.config()) : isSanityClientLike(_options) ? options = clientConfigToOptions(_options.clientConfig) : options = _options || {}, options;
}
function createBuilder(Builder, _options) {
    const options = getOptions(_options);
    return new Builder(null, options);
}
function createImageUrlBuilder(options) {
    return createBuilder(ImageUrlBuilderImpl, options);
}
function constructNewOptions(currentOptions, options) {
    const baseUrl = options.baseUrl || currentOptions.baseUrl, newOptions = {
        baseUrl
    };
    for(const key in options)if (options.hasOwnProperty(key)) {
        const specKey = rewriteSpecName(key);
        newOptions[specKey] = options[key];
    }
    return {
        baseUrl,
        ...newOptions
    };
}
class ImageUrlBuilderImpl {
    options;
    constructor(parent, options){
        this.options = parent ? {
            ...parent.options || {},
            ...options || {}
        } : {
            ...options || {}
        };
    }
    withOptions(options) {
        const newOptions = constructNewOptions(this.options, options);
        return new ImageUrlBuilderImpl(this, newOptions);
    }
    // The image to be represented. Accepts a Sanity 'image'-document, 'asset'-document or
    // _id of asset. To get the benefit of automatic hot-spot/crop integration with the content
    // studio, the 'image'-document must be provided.
    image(source) {
        return this.withOptions({
            source
        });
    }
    // Specify the dataset
    dataset(dataset) {
        return this.withOptions({
            dataset
        });
    }
    // Specify the projectId
    projectId(projectId) {
        return this.withOptions({
            projectId
        });
    }
    withClient(client) {
        const newOptions = getOptions(client), preservedOptions = {
            ...this.options
        };
        return delete preservedOptions.baseUrl, delete preservedOptions.projectId, delete preservedOptions.dataset, delete preservedOptions.mediaLibraryId, delete preservedOptions.canvasId, new ImageUrlBuilderImpl(null, {
            ...newOptions,
            ...preservedOptions
        });
    }
    // Specify background color
    bg(bg) {
        return this.withOptions({
            bg
        });
    }
    // Set DPR scaling factor
    dpr(dpr) {
        return this.withOptions(dpr && dpr !== 1 ? {
            dpr
        } : {});
    }
    // Specify the width of the image in pixels
    width(width) {
        return this.withOptions({
            width
        });
    }
    // Specify the height of the image in pixels
    height(height) {
        return this.withOptions({
            height
        });
    }
    // Specify focal point in fraction of image dimensions. Each component 0.0-1.0
    focalPoint(x, y) {
        return this.withOptions({
            focalPoint: {
                x,
                y
            }
        });
    }
    maxWidth(maxWidth) {
        return this.withOptions({
            maxWidth
        });
    }
    minWidth(minWidth) {
        return this.withOptions({
            minWidth
        });
    }
    maxHeight(maxHeight) {
        return this.withOptions({
            maxHeight
        });
    }
    minHeight(minHeight) {
        return this.withOptions({
            minHeight
        });
    }
    // Specify width and height in pixels
    size(width, height) {
        return this.withOptions({
            width,
            height
        });
    }
    // Specify blur between 0 and 100
    blur(blur) {
        return this.withOptions({
            blur
        });
    }
    sharpen(sharpen) {
        return this.withOptions({
            sharpen
        });
    }
    // Specify the desired rectangle of the image
    rect(left, top, width, height) {
        return this.withOptions({
            rect: {
                left,
                top,
                width,
                height
            }
        });
    }
    // Specify the image format of the image. 'jpg', 'pjpg', 'png', 'webp'
    format(format) {
        return this.withOptions({
            format
        });
    }
    invert(invert) {
        return this.withOptions({
            invert
        });
    }
    // Rotation in degrees 0, 90, 180, 270
    orientation(orientation) {
        return this.withOptions({
            orientation
        });
    }
    // Compression quality 0-100
    quality(quality) {
        return this.withOptions({
            quality
        });
    }
    // Make it a download link. Parameter is default filename.
    forceDownload(download) {
        return this.withOptions({
            download
        });
    }
    // Flip image horizontally
    flipHorizontal() {
        return this.withOptions({
            flipHorizontal: !0
        });
    }
    // Flip image vertically
    flipVertical() {
        return this.withOptions({
            flipVertical: !0
        });
    }
    // Ignore crop/hotspot from image record, even when present
    ignoreImageParams() {
        return this.withOptions({
            ignoreImageParams: !0
        });
    }
    fit(value) {
        if (validFits.indexOf(value) === -1) throw new Error(`Invalid fit mode "${value}"`);
        return this.withOptions({
            fit: value
        });
    }
    crop(value) {
        if (validCrops.indexOf(value) === -1) throw new Error(`Invalid crop mode "${value}"`);
        return this.withOptions({
            crop: value
        });
    }
    // Saturation
    saturation(saturation) {
        return this.withOptions({
            saturation
        });
    }
    auto(value) {
        if (validAutoModes.indexOf(value) === -1) throw new Error(`Invalid auto mode "${value}"`);
        return this.withOptions({
            auto: value
        });
    }
    // Specify the number of pixels to pad the image
    pad(pad) {
        return this.withOptions({
            pad
        });
    }
    // Vanity URL for more SEO friendly URLs
    vanityName(value) {
        return this.withOptions({
            vanityName: value
        });
    }
    frame(frame) {
        if (frame !== 1) throw new Error(`Invalid frame value "${frame}"`);
        return this.withOptions({
            frame
        });
    }
    // Gets the url based on the submitted parameters
    url() {
        return urlForImage(this.options);
    }
    // Alias for url()
    toString() {
        return this.url();
    }
}
function once(fn) {
    let didCall = !1, returnValue;
    return (...args)=>(didCall || (returnValue = fn(...args), didCall = !0), returnValue);
}
const createWarningPrinter = (message)=>once((...args)=>{
        console.warn(message.join(" "), ...args);
    }), printNoDefaultExport = createWarningPrinter([
    "The default export of @sanity/image-url has been deprecated. Use the named export `createImageUrlBuilder` instead."
]);
function defineDeprecated(createImageUrlBuilder2) {
    return function(options) {
        return printNoDefaultExport(), createImageUrlBuilder2(options);
    };
}
;
}),
"[project]/sanity/env.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "apiVersion",
    ()=>apiVersion,
    "dataset",
    ()=>dataset,
    "projectId",
    ()=>projectId
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const apiVersion = "2025-02-19";
const projectId = assert(("TURBOPACK compile-time value", "0zolewrb"), "NEXT_PUBLIC_SANITY_PROJECT_ID");
const dataset = assert(("TURBOPACK compile-time value", "production"), "NEXT_PUBLIC_SANITY_DATASET");
function assert(value, name) {
    if (!value) throw new Error(`Falta la variable de entorno ${name}. Corré \`vercel env pull\`.`);
    return value;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/sanity/lib/image.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "focalPoint",
    ()=>focalPoint,
    "imageSize",
    ()=>imageSize,
    "imageUrl",
    ()=>imageUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$sanity$2f$image$2d$url$2f$lib$2f$_chunks$2d$es$2f$compat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@sanity/image-url/lib/_chunks-es/compat.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$sanity$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/sanity/env.ts [app-client] (ecmascript)");
;
;
const builder = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$sanity$2f$image$2d$url$2f$lib$2f$_chunks$2d$es$2f$compat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createImageUrlBuilder"])({
    projectId: __TURBOPACK__imported__module__$5b$project$5d2f$sanity$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["projectId"],
    dataset: __TURBOPACK__imported__module__$5b$project$5d2f$sanity$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dataset"]
});
function imageUrl(image) {
    return builder.image(image).auto("format").fit("max");
}
function focalPoint(image) {
    const h = image?.hotspot;
    return h ? `${Math.round(h.x * 100)}% ${Math.round(h.y * 100)}%` : "50% 30%";
}
function imageSize(image) {
    const ref = image?.asset?._ref ?? "";
    const m = /-(\d+)x(\d+)-/.exec(ref);
    return m ? {
        width: Number(m[1]),
        height: Number(m[2])
    } : {
        width: 1600,
        height: 1000
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);})()

//# sourceMappingURL=_1p-de75yhkst5._.js.map