(()=>{"use strict";(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/components/audio.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AudioProvider",
    ()=>AudioProvider,
    "STOP_MEDIA",
    ()=>STOP_MEDIA,
    "formatTime",
    ()=>formatTime,
    "useAudioDuration",
    ()=>useAudioDuration,
    "useDemoAudio",
    ()=>useDemoAudio,
    "usePeaks",
    ()=>usePeaks
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
"use client";
;
const AudioCtx = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function useDemoAudio() {
    _s();
    const ctx = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AudioCtx);
    if (!ctx) throw new Error("useDemoAudio must be used inside <AudioProvider>");
    return ctx;
}
_s(useDemoAudio, "/dMy7t63NXD4eYACoT93CePwGrg=");
const STOP_MEDIA = "media:stop";
function AudioProvider({ children }) {
    _s1();
    const el = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [current, setCurrent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [playing, setPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [time, setTime] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [duration, setDuration] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    // One <audio> for the whole site, so only one demo ever sounds at a time.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AudioProvider.useEffect": ()=>{
            const audio = new Audio();
            audio.preload = "none";
            el.current = audio;
            const onTime = {
                "AudioProvider.useEffect.onTime": ()=>setTime(audio.currentTime)
            }["AudioProvider.useEffect.onTime"];
            const onMeta = {
                "AudioProvider.useEffect.onMeta": ()=>setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
            }["AudioProvider.useEffect.onMeta"];
            const onPlay = {
                "AudioProvider.useEffect.onPlay": ()=>setPlaying(true)
            }["AudioProvider.useEffect.onPlay"];
            const onPause = {
                "AudioProvider.useEffect.onPause": ()=>setPlaying(false)
            }["AudioProvider.useEffect.onPause"];
            const onEnd = {
                "AudioProvider.useEffect.onEnd": ()=>{
                    setPlaying(false);
                    setTime(0);
                }
            }["AudioProvider.useEffect.onEnd"];
            audio.addEventListener("timeupdate", onTime);
            audio.addEventListener("loadedmetadata", onMeta);
            audio.addEventListener("play", onPlay);
            audio.addEventListener("pause", onPause);
            audio.addEventListener("ended", onEnd);
            const onStop = {
                "AudioProvider.useEffect.onStop": ()=>audio.pause()
            }["AudioProvider.useEffect.onStop"];
            window.addEventListener(STOP_MEDIA, onStop);
            return ({
                "AudioProvider.useEffect": ()=>{
                    audio.pause();
                    audio.removeEventListener("timeupdate", onTime);
                    audio.removeEventListener("loadedmetadata", onMeta);
                    audio.removeEventListener("play", onPlay);
                    audio.removeEventListener("pause", onPause);
                    audio.removeEventListener("ended", onEnd);
                    window.removeEventListener(STOP_MEDIA, onStop);
                }
            })["AudioProvider.useEffect"];
        }
    }["AudioProvider.useEffect"], []);
    const load = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AudioProvider.useCallback[load]": (track)=>{
            const audio = el.current;
            if (!audio) return null;
            if (current !== track.id) {
                audio.src = track.src;
                setCurrent(track.id);
                setTime(0);
                setDuration(0);
            }
            return audio;
        }
    }["AudioProvider.useCallback[load]"], [
        current
    ]);
    const toggle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AudioProvider.useCallback[toggle]": (track)=>{
            const audio = el.current;
            if (!audio) return;
            if (current === track.id && !audio.paused) {
                audio.pause();
                return;
            }
            // A demo and a video never talk over each other.
            document.querySelectorAll("video").forEach({
                "AudioProvider.useCallback[toggle]": (v)=>v.pause()
            }["AudioProvider.useCallback[toggle]"]);
            load(track)?.play().catch({
                "AudioProvider.useCallback[toggle]": ()=>setPlaying(false)
            }["AudioProvider.useCallback[toggle]"]);
        }
    }["AudioProvider.useCallback[toggle]"], [
        current,
        load
    ]);
    const stop = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AudioProvider.useCallback[stop]": ()=>el.current?.pause()
    }["AudioProvider.useCallback[stop]"], []);
    const seek = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AudioProvider.useCallback[seek]": (track, seconds)=>{
            const audio = load(track);
            if (!audio) return;
            audio.currentTime = seconds;
            setTime(seconds);
        }
    }["AudioProvider.useCallback[seek]"], [
        load
    ]);
    const value = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AudioProvider.useMemo[value]": ()=>({
                current,
                playing,
                time,
                duration,
                toggle,
                seek,
                stop
            })
    }["AudioProvider.useMemo[value]"], [
        current,
        playing,
        time,
        duration,
        toggle,
        seek,
        stop
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AudioCtx.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/app/components/audio.tsx",
        lineNumber: 113,
        columnNumber: 10
    }, this);
}
_s1(AudioProvider, "ZSTESGranqYb3/UYWSWwd9VMiso=");
_c = AudioProvider;
function formatTime(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
/* ---- Per-file facts, measured once in the browser and kept for the session ---- */ const durations = new Map();
function useAudioDuration(src) {
    _s2();
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useAudioDuration.useEffect": ()=>{
            let alive = true;
            if (!durations.has(src)) {
                durations.set(src, new Promise({
                    "useAudioDuration.useEffect": (resolve)=>{
                        const a = new Audio();
                        a.preload = "metadata";
                        a.onloadedmetadata = ({
                            "useAudioDuration.useEffect": ()=>resolve(Number.isFinite(a.duration) ? a.duration : 0)
                        })["useAudioDuration.useEffect"];
                        a.onerror = ({
                            "useAudioDuration.useEffect": ()=>resolve(0)
                        })["useAudioDuration.useEffect"];
                        a.src = src;
                    }
                }["useAudioDuration.useEffect"]));
            }
            durations.get(src).then({
                "useAudioDuration.useEffect": (d)=>alive && setValue(d)
            }["useAudioDuration.useEffect"]);
            return ({
                "useAudioDuration.useEffect": ()=>{
                    alive = false;
                }
            })["useAudioDuration.useEffect"];
        }
    }["useAudioDuration.useEffect"], [
        src
    ]);
    return value;
}
_s2(useAudioDuration, "QNA6AqGJKsyY0NGOv8Nup0fReMk=");
const peaksCache = new Map();
const BARS = 96;
function usePeaks(src, enabled) {
    _s3();
    const [peaks, setPeaks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePeaks.useEffect": ()=>{
            if (!enabled) return;
            let alive = true;
            if (!peaksCache.has(src)) {
                peaksCache.set(src, fetch(src).then({
                    "usePeaks.useEffect": (r)=>r.arrayBuffer()
                }["usePeaks.useEffect"]).then({
                    "usePeaks.useEffect": (buf)=>new OfflineAudioContext(1, 1, 44100).decodeAudioData(buf)
                }["usePeaks.useEffect"]).then({
                    "usePeaks.useEffect": (audio)=>{
                        const data = audio.getChannelData(0);
                        const size = Math.floor(data.length / BARS);
                        const out = [];
                        for(let b = 0; b < BARS; b++){
                            let sum = 0;
                            for(let i = b * size; i < (b + 1) * size; i += 8)sum += data[i] * data[i];
                            out.push(Math.sqrt(sum / (size / 8)));
                        }
                        const max = Math.max(...out) || 1;
                        return out.map({
                            "usePeaks.useEffect": (v)=>Math.round(v / max * 1000) / 1000
                        }["usePeaks.useEffect"]);
                    }
                }["usePeaks.useEffect"])// Without CORS access to the file the row shows a plain progress line, never an invented waveform.
                .catch({
                    "usePeaks.useEffect": ()=>[]
                }["usePeaks.useEffect"]));
            }
            peaksCache.get(src).then({
                "usePeaks.useEffect": (p)=>alive && setPeaks(p)
            }["usePeaks.useEffect"]);
            return ({
                "usePeaks.useEffect": ()=>{
                    alive = false;
                }
            })["usePeaks.useEffect"];
        }
    }["usePeaks.useEffect"], [
        src,
        enabled
    ]);
    return peaks;
}
_s3(usePeaks, "TT6R9Jqn8+Q/DNjpSaBzjiqsmeI=");
var _c;
__turbopack_context__.k.register(_c, "AudioProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/components/copy-email.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CopyEmail",
    ()=>CopyEmail
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/icons.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function CopyEmail({ email, label, done }) {
    _s();
    const [copied, setCopied] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const copy = async ()=>{
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(()=>setCopied(false), 2200);
        } catch  {
            window.location.href = `mailto:${email}`;
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "btn",
                onClick: copy,
                children: [
                    copied ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CheckIcon"], {}, void 0, false, {
                        fileName: "[project]/app/components/copy-email.tsx",
                        lineNumber: 20,
                        columnNumber: 19
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CopyIcon"], {}, void 0, false, {
                        fileName: "[project]/app/components/copy-email.tsx",
                        lineNumber: 20,
                        columnNumber: 35
                    }, this),
                    copied ? done : label
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/copy-email.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                "aria-live": "polite",
                children: copied ? done : ""
            }, void 0, false, {
                fileName: "[project]/app/components/copy-email.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/copy-email.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
_s(CopyEmail, "NE86rL3vg4NVcTTWDavsT0hUBJs=");
_c = CopyEmail;
var _c;
__turbopack_context__.k.register(_c, "CopyEmail");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/components/header.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SiteHeader",
    ()=>SiteHeader,
    "Wordmark",
    ()=>Wordmark
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$ui$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/content/ui.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/i18n.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/icons.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
function Wordmark({ lang }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        className: "wordmark",
        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["href"])(lang, "home"),
        "aria-label": `${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$ui$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BRAND"]}, ${__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$ui$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ui"][lang].nav.home}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                className: "wordmark-mark",
                src: "/media/isotipo-ra.png",
                alt: "",
                width: 426,
                height: 436,
                sizes: "48px",
                preload: true
            }, void 0, false, {
                fileName: "[project]/app/components/header.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "wordmark-text",
                children: [
                    "Rocío ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        children: "de"
                    }, void 0, false, {
                        fileName: "[project]/app/components/header.tsx",
                        lineNumber: 27,
                        columnNumber: 15
                    }, this),
                    " Voces"
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/header.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/header.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_c = Wordmark;
/** ES / EN as two links to the same page in the other language. */ function LangSwitch({ lang }) {
    _s();
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const { key, rest } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parsePath"])(path);
    const t = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$ui$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ui"][lang].nav;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "lang",
        role: "group",
        "aria-label": t.lang,
        children: [
            "es",
            "en"
        ].map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["href"])(l, key ?? "home", rest),
                hrefLang: l,
                lang: l,
                "aria-current": l === lang ? "true" : undefined,
                "aria-label": t.langNames[l],
                children: l.toUpperCase()
            }, l, false, {
                fileName: "[project]/app/components/header.tsx",
                lineNumber: 41,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/app/components/header.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_s(LangSwitch, "kx72sda92+XlSh1QiZvq/YVQxpY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c1 = LangSwitch;
function useCurrentKey() {
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["parsePath"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])()).key;
}
_s1(useCurrentKey, "wVXOWZKWdId76kQQO0KX6Oz3JDA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
const AREA_KEYS = [
    "voces",
    "periodismo",
    "locucion",
    "conduccion"
];
function SiteHeader({ lang, items, areas }) {
    _s2();
    const t = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$ui$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ui"][lang];
    const current = useCurrentKey();
    const menu = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    // A link inside the menu navigates without a reload: close the menu when the page changes.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SiteHeader.useEffect": ()=>{
            menu.current?.close();
        }
    }["SiteHeader.useEffect"], [
        path
    ]);
    const isCurrent = (key)=>key === current || key === "voces" && current !== null && AREA_KEYS.includes(current);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "nav",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                className: "skip",
                href: "#contenido",
                children: t.skip
            }, void 0, false, {
                fileName: "[project]/app/components/header.tsx",
                lineNumber: 87,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "nav-inner",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Wordmark, {
                        lang: lang
                    }, void 0, false, {
                        fileName: "[project]/app/components/header.tsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "nav-links",
                        "aria-label": t.nav.label,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            children: items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["href"])(lang, item.key),
                                        "aria-current": isCurrent(item.key) ? "page" : undefined,
                                        children: item.label
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/header.tsx",
                                        lineNumber: 96,
                                        columnNumber: 17
                                    }, this)
                                }, item.key, false, {
                                    fileName: "[project]/app/components/header.tsx",
                                    lineNumber: 95,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/components/header.tsx",
                            lineNumber: 93,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/components/header.tsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "nav-end",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LangSwitch, {
                                lang: lang
                            }, void 0, false, {
                                fileName: "[project]/app/components/header.tsx",
                                lineNumber: 104,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                className: "btn btn--primary btn--small nav-cta",
                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["href"])(lang, "contacto"),
                                children: [
                                    t.nav.cta,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ArrowRightIcon"], {}, void 0, false, {
                                        fileName: "[project]/app/components/header.tsx",
                                        lineNumber: 107,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/header.tsx",
                                lineNumber: 105,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "menu-btn",
                                "aria-haspopup": "dialog",
                                "aria-controls": "menu",
                                onClick: ()=>menu.current?.showModal(),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MenuIcon"], {}, void 0, false, {
                                        fileName: "[project]/app/components/header.tsx",
                                        lineNumber: 116,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: t.nav.menu
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/header.tsx",
                                        lineNumber: 117,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/header.tsx",
                                lineNumber: 109,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/header.tsx",
                        lineNumber: 103,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/header.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
                id: "menu",
                ref: menu,
                className: "menu",
                "aria-label": t.nav.menu,
                onClick: (e)=>{
                    // The backdrop closes it; so does a link to a section of the page already open (no page change).
                    if (e.target === e.currentTarget || e.target.closest("a")) e.currentTarget.close();
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "menu-inner",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "menu-top",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Wordmark, {
                                    lang: lang
                                }, void 0, false, {
                                    fileName: "[project]/app/components/header.tsx",
                                    lineNumber: 134,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "menu-close",
                                    onClick: ()=>menu.current?.close(),
                                    "aria-label": t.nav.close,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CloseIcon"], {}, void 0, false, {
                                        fileName: "[project]/app/components/header.tsx",
                                        lineNumber: 136,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/components/header.tsx",
                                    lineNumber: 135,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/header.tsx",
                            lineNumber: 133,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            "aria-label": t.nav.label,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "menu-links",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["href"])(lang, "home"),
                                            "aria-current": current === "home" ? "page" : undefined,
                                            children: t.nav.home
                                        }, void 0, false, {
                                            fileName: "[project]/app/components/header.tsx",
                                            lineNumber: 142,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/header.tsx",
                                        lineNumber: 141,
                                        columnNumber: 15
                                    }, this),
                                    items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["href"])(lang, item.key),
                                                    "aria-current": current === item.key ? "page" : undefined,
                                                    children: item.label
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/header.tsx",
                                                    lineNumber: 148,
                                                    columnNumber: 19
                                                }, this),
                                                item.key === "voces" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                    className: "menu-sub",
                                                    children: areas.map((a)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["href"])(lang, a.key),
                                                                "aria-current": current === a.key ? "page" : undefined,
                                                                children: a.label
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/components/header.tsx",
                                                                lineNumber: 155,
                                                                columnNumber: 27
                                                            }, this)
                                                        }, a.key, false, {
                                                            fileName: "[project]/app/components/header.tsx",
                                                            lineNumber: 154,
                                                            columnNumber: 25
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/header.tsx",
                                                    lineNumber: 152,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, item.key, true, {
                                            fileName: "[project]/app/components/header.tsx",
                                            lineNumber: 147,
                                            columnNumber: 17
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/header.tsx",
                                lineNumber: 140,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/components/header.tsx",
                            lineNumber: 139,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "menu-foot",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    className: "btn btn--primary nav-cta",
                                    href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["href"])(lang, "contacto"),
                                    children: [
                                        t.nav.cta,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ArrowRightIcon"], {}, void 0, false, {
                                            fileName: "[project]/app/components/header.tsx",
                                            lineNumber: 169,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/components/header.tsx",
                                    lineNumber: 167,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LangSwitch, {
                                    lang: lang
                                }, void 0, false, {
                                    fileName: "[project]/app/components/header.tsx",
                                    lineNumber: 171,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/header.tsx",
                            lineNumber: 166,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/components/header.tsx",
                    lineNumber: 132,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/components/header.tsx",
                lineNumber: 122,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/header.tsx",
        lineNumber: 86,
        columnNumber: 5
    }, this);
}
_s2(SiteHeader, "sA30rba2bhvi309giODbK2He+2U=", false, function() {
    return [
        useCurrentKey,
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c2 = SiteHeader;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Wordmark");
__turbopack_context__.k.register(_c1, "LangSwitch");
__turbopack_context__.k.register(_c2, "SiteHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/components/icons.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// One drawn set: filled transport glyphs, 2.5px square-capped strokes for the rest.
__turbopack_context__.s([
    "ArrowIcon",
    ()=>ArrowIcon,
    "ArrowLeftIcon",
    ()=>ArrowLeftIcon,
    "ArrowRightIcon",
    ()=>ArrowRightIcon,
    "CheckIcon",
    ()=>CheckIcon,
    "CloseIcon",
    ()=>CloseIcon,
    "CopyIcon",
    ()=>CopyIcon,
    "MailIcon",
    ()=>MailIcon,
    "MenuIcon",
    ()=>MenuIcon,
    "PauseIcon",
    ()=>PauseIcon,
    "PlayIcon",
    ()=>PlayIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function PlayIcon({ className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: className,
        "aria-hidden": "true",
        focusable: "false",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M6 3.5v17l14.5-8.5z",
            fill: "currentColor"
        }, void 0, false, {
            fileName: "[project]/app/components/icons.tsx",
            lineNumber: 8,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/components/icons.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = PlayIcon;
function PauseIcon({ className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: className,
        "aria-hidden": "true",
        focusable: "false",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M5 3.5h5v17H5zM14 3.5h5v17h-5z",
            fill: "currentColor"
        }, void 0, false, {
            fileName: "[project]/app/components/icons.tsx",
            lineNumber: 16,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/components/icons.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_c1 = PauseIcon;
const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.5,
    strokeLinecap: "square",
    strokeLinejoin: "miter"
};
function ArrowIcon({ className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: className,
        "aria-hidden": "true",
        focusable: "false",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M7 17 17 7M8.5 7H17v8.5",
            ...stroke
        }, void 0, false, {
            fileName: "[project]/app/components/icons.tsx",
            lineNumber: 32,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/components/icons.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
_c2 = ArrowIcon;
function MailIcon({ className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: className,
        "aria-hidden": "true",
        focusable: "false",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M3 5.5h18v13H3z",
                ...stroke
            }, void 0, false, {
                fileName: "[project]/app/components/icons.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m3.5 6.5 8.5 7 8.5-7",
                ...stroke
            }, void 0, false, {
                fileName: "[project]/app/components/icons.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/icons.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_c3 = MailIcon;
function CopyIcon({ className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: className,
        "aria-hidden": "true",
        focusable: "false",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8.5 8.5h11v12h-11z",
                ...stroke
            }, void 0, false, {
                fileName: "[project]/app/components/icons.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M15.5 4.5h-11v12",
                ...stroke
            }, void 0, false, {
                fileName: "[project]/app/components/icons.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/icons.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
_c4 = CopyIcon;
function CheckIcon({ className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: className,
        "aria-hidden": "true",
        focusable: "false",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m4.5 12.5 5 5 10-11",
            ...stroke
        }, void 0, false, {
            fileName: "[project]/app/components/icons.tsx",
            lineNumber: 58,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/components/icons.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_c5 = CheckIcon;
function CloseIcon({ className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: className,
        "aria-hidden": "true",
        focusable: "false",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m6 6 12 12M18 6 6 18",
            ...stroke
        }, void 0, false, {
            fileName: "[project]/app/components/icons.tsx",
            lineNumber: 66,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/components/icons.tsx",
        lineNumber: 65,
        columnNumber: 5
    }, this);
}
_c6 = CloseIcon;
function ArrowRightIcon({ className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: className,
        "aria-hidden": "true",
        focusable: "false",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M4 12h15M13 6l6 6-6 6",
            ...stroke
        }, void 0, false, {
            fileName: "[project]/app/components/icons.tsx",
            lineNumber: 74,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/components/icons.tsx",
        lineNumber: 73,
        columnNumber: 5
    }, this);
}
_c7 = ArrowRightIcon;
function ArrowLeftIcon({ className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: className,
        "aria-hidden": "true",
        focusable: "false",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M20 12H5M11 6l-6 6 6 6",
            ...stroke
        }, void 0, false, {
            fileName: "[project]/app/components/icons.tsx",
            lineNumber: 82,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/components/icons.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
_c8 = ArrowLeftIcon;
function MenuIcon({ className }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: className,
        "aria-hidden": "true",
        focusable: "false",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M3.5 7h17M3.5 12h17M3.5 17h17",
            ...stroke
        }, void 0, false, {
            fileName: "[project]/app/components/icons.tsx",
            lineNumber: 90,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/components/icons.tsx",
        lineNumber: 89,
        columnNumber: 5
    }, this);
}
_c9 = MenuIcon;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9;
__turbopack_context__.k.register(_c, "PlayIcon");
__turbopack_context__.k.register(_c1, "PauseIcon");
__turbopack_context__.k.register(_c2, "ArrowIcon");
__turbopack_context__.k.register(_c3, "MailIcon");
__turbopack_context__.k.register(_c4, "CopyIcon");
__turbopack_context__.k.register(_c5, "CheckIcon");
__turbopack_context__.k.register(_c6, "CloseIcon");
__turbopack_context__.k.register(_c7, "ArrowRightIcon");
__turbopack_context__.k.register(_c8, "ArrowLeftIcon");
__turbopack_context__.k.register(_c9, "MenuIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/content/ui.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BRAND",
    ()=>BRAND,
    "ui",
    ()=>ui
]);
const BRAND = "Rocío de Voces";
const ui = {
    es: {
        skip: "Saltar al contenido",
        nav: {
            label: "Principal",
            home: "Inicio",
            voces: "Mis voces",
            marcas: "Marcas",
            portfolio: "Portfolio",
            sobreMi: "Sobre mí",
            cursos: "Cursos",
            noticias: "Noticias",
            cta: "Creemos juntos",
            menu: "Menú",
            close: "Cerrar menú",
            lang: "Idioma",
            langNames: {
                es: "Español",
                en: "English"
            }
        },
        home: {
            presentationLabel: "Presentación",
            onAir: "Mi voz en",
            facetsLabel: "Mis formas de comunicar",
            facets: {
                periodismo: "Periodismo",
                locucion: "Locución",
                entrevistas: "Entrevistas",
                conduccion: "Conducción",
                contenido: "Contenido"
            },
            more: "Conocé más",
            write: "Escribime",
            reelTitle: "Mirá mi trabajo",
            reelLede: "Conducción, coberturas y voz, tal como salieron al aire.",
            reelAll: "Ver todo el portfolio",
            piece: "Pieza",
            of: "de",
            prev: "Anterior",
            next: "Siguiente",
            vocesTitle: "Mis voces",
            vocesLede: "Muchas formas de comunicar, cada una con su propio trabajo para ver y escuchar.",
            listenTitle: "Escuchá mi voz",
            listenLede: "Demos de locución, para escuchar acá mismo.",
            listenAll: "Todos los demos",
            brandsTitle: "¿Sos una marca?",
            brandsCta: "Ver la propuesta para marcas",
            mediaKit: "Ver media kit"
        },
        area: {
            hire: "Pedir una cotización",
            services: "Qué hago",
            languages: "Idiomas",
            work: "Trabajos",
            listenDemos: "Escuchar los demos",
            demosTitle: "Demos de voz",
            demosLede: "Organizados por categoría. Tocá cualquiera para escucharlo.",
            equipment: "Equipo",
            otherAreas: "Otras voces",
            closeTitle: "¿Lo hacemos juntos?",
            closeLede: "Contame qué necesitás y te respondo con una propuesta.",
            see: "Ver"
        },
        voces: {
            title: "Mis voces",
            lede: "Periodismo, locución y conducción: tres formas de trabajar, siempre en español y en inglés.",
            brandsLine: "¿Buscás contenido para tu marca?",
            brandsLink: "Marcas y creación de contenido"
        },
        voiceCategories: {
            comercial: "Comercial",
            institucional: "Institucional",
            narracion: "Narraciones",
            otros: "Otros demos"
        },
        formats: {
            youtube: "Video",
            video: "Video",
            audio: "Voz",
            photo: "Foto",
            link: "Enlace"
        },
        areaNames: {
            periodismo: "Periodismo",
            locucion: "Locución",
            conduccion: "Conducción",
            marcas: "Contenido"
        },
        langTags: {
            es: "Español",
            en: "Inglés"
        },
        brands: {
            networks: "Mis redes",
            metricsTitle: "Números",
            metricsEmpty: "Pedime el media kit actualizado con alcance y métricas de cada red.",
            ig: {
                period: "Últimos {n} días",
                updated: "actualizado el",
                followers: "Seguidores",
                posts: "{n} publicaciones",
                reach: "Cuentas alcanzadas",
                inPeriod: "en {n} días",
                reelViews: "Vistas por reel",
                reelViewsSub: "promedio",
                engagement: "Interacción",
                engagementSub: "promedio por publicación",
                views: "Visualizaciones",
                accountsEngaged: "Cuentas que interactuaron",
                countries: "Dónde está mi audiencia",
                gender: "Género",
                women: "Mujeres",
                men: "Hombres",
                ages: "Edad"
            }
        },
        about: {
            formation: "Formación",
            outlets: "Medios",
            outletsLede: "Donde trabajé en televisión, radio y medios digitales.",
            portfolioTitle: "Portfolio",
            portfolioLede: "Una selección de mi trabajo. El resto, en el portfolio completo.",
            portfolioLink: "Ver el portfolio completo",
            title: "Sobre mí",
            journey: "Mi recorrido",
            journeyLede: "Dónde me formé y hacia dónde voy.",
            now: "Hoy",
            also: "También",
            kinds: {
                formacion: "Formación",
                trabajo: "Trabajo",
                cobertura: "Cobertura"
            },
            facts: "En pocas palabras",
            craft: "Oficio",
            licence: "Matrícula",
            licenceValue: "Locutora Nacional · ISER 13916",
            languages: "Idiomas",
            languagesValue: "Español e inglés",
            social: "Redes"
        },
        portfolio: {
            title: "Portfolio",
            lede: "Fotos, videos y demos de mi trabajo. Filtrá por área.",
            filterLabel: "Filtrar por área",
            all: "Todo",
            demos: "Demos de voz",
            empty: "Todavía no hay trabajos en esta área.",
            count: {
                one: "1 trabajo",
                other: "{n} trabajos"
            }
        },
        form: {
            title: "Creemos juntos.",
            lede: "¿Tenés un proyecto, una propuesta o una idea? Contame qué necesitás y pensemos juntos cómo llevarla adelante.",
            typeLegend: "¿Qué tipo de propuesta tenés?",
            types: {
                periodismo: "Periodismo y coberturas",
                locucion: "Locución y voz comercial",
                conduccion: "Conducción y entrevistas",
                marcas: "Creación de contenido para marcas",
                otros: "Asesorías y otros proyectos"
            },
            name: "Nombre",
            company: "Empresa u organización",
            email: "Email",
            project: "Descripción del proyecto",
            projectHint: "Qué querés hacer, para quién y dónde se va a ver o escuchar.",
            details: "Más detalles",
            detailsHint: "Fecha, lugar, duración, idioma, plazos: lo que ya sepas.",
            optional: "opcional",
            submit: "Preparar mensaje",
            required: "Completá este dato.",
            invalidEmail: "Revisá el email: falta algo.",
            pickType: "Elegí un tipo de propuesta.",
            errorSummary: "Faltan algunos datos para preparar el mensaje.",
            doneTitle: "Tu mensaje está listo.",
            doneBody: "Se abrió tu programa de correo con todo escrito. Si no se abrió, copiá el mensaje y mandalo a",
            copyMessage: "Copiar el mensaje",
            copied: "Copiado",
            edit: "Volver a editar",
            subject: "{type} · {name}",
            bodyIntro: "Hola Rocío,",
            direct: "¿Preferís escribirme directo?",
            elsewhere: "También estoy en"
        },
        contact: {
            title: "Creemos juntos",
            lede: "¿Tenés un proyecto, una propuesta o una idea? Contame qué necesitás y pensemos juntos cómo llevarla adelante.",
            cta: "Contame tu idea",
            copy: "Copiar mail",
            copied: "Copiado"
        },
        offers: {
            title: "Cursos, asesorías y productos",
            lede: "Para aprender a comunicar, practicar inglés o llevarte algo de Rocío de Voces.",
            kinds: {
                curso: "Cursos",
                asesoria: "Asesorías y coaching",
                hotmart: "Curso online",
                ingles: "Conversaciones en inglés",
                merch: "Merchandising"
            },
            fallbackButton: "Quiero saber más",
            empty: "Muy pronto vas a encontrar acá mis cursos, asesorías y productos. Si te interesa alguno, escribime.",
            kind: {
                curso: "Curso",
                asesoria: "Asesoría",
                hotmart: "Curso online",
                ingles: "Conversaciones en inglés",
                merch: "Producto"
            },
            modalities: {
                presencial: "Presencial",
                online: "Online",
                hibrido: "Presencial y online"
            },
            facts: {
                modality: "Modalidad",
                duration: "Duración",
                schedule: "Fechas",
                place: "Lugar",
                price: "Precio"
            },
            audience: "¿Para quién es?",
            outcomes: "Qué vas a aprender",
            program: "Programa",
            includes: "Incluye",
            see: "Ver el curso",
            back: "Todos los cursos",
            others: "También te puede interesar",
            questions: "¿Tenés dudas? Escribime",
            details: "Datos del curso"
        },
        news: {
            title: "Noticias",
            lede: "Noticias, artículos y reflexiones sobre mi trabajo y lo que me interesa.",
            sections: "Secciones",
            all: "Todas",
            empty: "Muy pronto, las primeras noticias.",
            more: "Más noticias",
            back: "Todas las noticias",
            by: "Por",
            readTime: "{n} min de lectura",
            updated: "Actualizada el",
            share: "Compartir",
            copyLink: "Copiar enlace",
            copied: "Enlace copiado",
            related: "Seguí leyendo",
            homeTitle: "Últimas noticias",
            homeAll: "Todas las noticias",
            read: "Leer la nota",
            photo: "Foto",
            photos: "Fotos",
            watchInstagram: "Ver en Instagram",
            inSpanish: "En español",
            onlySpanish: "",
            count: {
                one: "1 noticia",
                other: "{n} noticias"
            }
        },
        notFound: {
            title: "Esta página no existe.",
            body: "Puede que el enlace haya cambiado.",
            home: "Volver al inicio"
        },
        footer: {
            role: "Periodista · Locutora · Conductora",
            rights: "© 2026 Rocío Araya"
        },
        player: {
            play: "Reproducir",
            pause: "Pausar",
            seek: "Posición del demo",
            close: "Cerrar video",
            watch: "Ver en YouTube",
            open: "Abrir"
        }
    },
    en: {
        skip: "Skip to content",
        nav: {
            label: "Main",
            home: "Home",
            voces: "My voices",
            marcas: "Brands",
            portfolio: "Portfolio",
            sobreMi: "About",
            cursos: "Courses",
            noticias: "News",
            cta: "Let's create",
            menu: "Menu",
            close: "Close menu",
            lang: "Language",
            langNames: {
                es: "Español",
                en: "English"
            }
        },
        home: {
            presentationLabel: "Introduction",
            onAir: "My voice on",
            facetsLabel: "My ways of communicating",
            facets: {
                periodismo: "Journalism",
                locucion: "Voice-over",
                entrevistas: "Interviews",
                conduccion: "Hosting",
                contenido: "Content"
            },
            more: "Get to know me",
            write: "Write to me",
            reelTitle: "Watch my work",
            reelLede: "Hosting, coverage and voice, just as they went on air.",
            reelAll: "See the full portfolio",
            piece: "Piece",
            of: "of",
            prev: "Previous",
            next: "Next",
            vocesTitle: "My voices",
            vocesLede: "Many ways to communicate, each with real work to watch and hear.",
            listenTitle: "Hear my voice",
            listenLede: "Voice-over demos you can play right here.",
            listenAll: "All demos",
            brandsTitle: "Are you a brand?",
            brandsCta: "See the offer for brands",
            mediaKit: "See media kit"
        },
        area: {
            hire: "Request a quote",
            services: "What I do",
            languages: "Languages",
            work: "Work",
            listenDemos: "Listen to the demos",
            demosTitle: "Voice demos",
            demosLede: "Sorted by category. Tap any of them to listen.",
            equipment: "Equipment",
            otherAreas: "Other voices",
            closeTitle: "Shall we do it together?",
            closeLede: "Tell me what you need and I'll get back to you with a proposal.",
            see: "See"
        },
        voces: {
            title: "My voices",
            lede: "Journalism, voice-over and hosting: three ways of working, always in Spanish and English.",
            brandsLine: "Looking for content for your brand?",
            brandsLink: "Brands and content creation"
        },
        voiceCategories: {
            comercial: "Commercial",
            institucional: "Corporate",
            narracion: "Narration",
            otros: "More demos"
        },
        formats: {
            youtube: "Video",
            video: "Video",
            audio: "Voice",
            photo: "Photo",
            link: "Link"
        },
        areaNames: {
            periodismo: "Journalism",
            locucion: "Voice-over",
            conduccion: "Hosting",
            marcas: "Content"
        },
        langTags: {
            es: "Spanish",
            en: "English"
        },
        brands: {
            networks: "My channels",
            metricsTitle: "Numbers",
            metricsEmpty: "Ask me for the current media kit with reach and metrics for each channel.",
            ig: {
                period: "Last {n} days",
                updated: "updated",
                followers: "Followers",
                posts: "{n} posts",
                reach: "Accounts reached",
                inPeriod: "in {n} days",
                reelViews: "Views per reel",
                reelViewsSub: "average",
                engagement: "Engagement",
                engagementSub: "average per post",
                views: "Views",
                accountsEngaged: "Accounts engaged",
                countries: "Where my audience is",
                gender: "Gender",
                women: "Women",
                men: "Men",
                ages: "Age"
            }
        },
        about: {
            formation: "Education",
            outlets: "Media",
            outletsLede: "Where I've worked in television, radio and digital media.",
            portfolioTitle: "Portfolio",
            portfolioLede: "A selection of my work. The rest is in the full portfolio.",
            portfolioLink: "See the full portfolio",
            title: "About me",
            journey: "My journey",
            journeyLede: "Where I trained and where I'm headed.",
            now: "Today",
            also: "Also",
            kinds: {
                formacion: "Education",
                trabajo: "Work",
                cobertura: "Coverage"
            },
            facts: "At a glance",
            craft: "Work",
            licence: "Licence",
            licenceValue: "Licensed National Announcer · ISER 13916",
            languages: "Languages",
            languagesValue: "Spanish and English",
            social: "Social"
        },
        portfolio: {
            title: "Portfolio",
            lede: "Photos, videos and demos of my work. Filter by area.",
            filterLabel: "Filter by area",
            all: "All",
            demos: "Voice demos",
            empty: "No work in this area yet.",
            count: {
                one: "1 piece",
                other: "{n} pieces"
            }
        },
        form: {
            title: "Let's create together.",
            lede: "Do you have a project, a proposal or an idea? Tell me what you need and let's work out together how to make it happen.",
            typeLegend: "What kind of proposal do you have?",
            types: {
                periodismo: "Journalism and coverage",
                locucion: "Voice-over and commercial voice",
                conduccion: "Hosting and interviews",
                marcas: "Content creation for brands",
                otros: "Consulting and other projects"
            },
            name: "Name",
            company: "Company or organisation",
            email: "Email",
            project: "About the project",
            projectHint: "What you want to do, who it's for and where it will be seen or heard.",
            details: "More details",
            detailsHint: "Date, place, length, language, deadlines: whatever you already know.",
            optional: "optional",
            submit: "Prepare message",
            required: "Please fill this in.",
            invalidEmail: "Check the email: something's missing.",
            pickType: "Choose a kind of proposal.",
            errorSummary: "A few details are missing before the message can be prepared.",
            doneTitle: "Your message is ready.",
            doneBody: "Your email app opened with everything written. If it didn't, copy the message and send it to",
            copyMessage: "Copy the message",
            copied: "Copied",
            edit: "Edit again",
            subject: "{type} · {name}",
            bodyIntro: "Hi Rocío,",
            direct: "Rather write to me directly?",
            elsewhere: "Also on"
        },
        contact: {
            title: "Let's create together",
            lede: "Do you have a project, a proposal or an idea? Tell me what you need and let's work out together how to make it happen.",
            cta: "Tell me your idea",
            copy: "Copy email",
            copied: "Copied"
        },
        offers: {
            title: "Courses, coaching and products",
            lede: "To learn to communicate, practise English or take a piece of Rocío de Voces home.",
            kinds: {
                curso: "Courses",
                asesoria: "Consulting and coaching",
                hotmart: "Online course",
                ingles: "English conversations",
                merch: "Merchandise"
            },
            fallbackButton: "Tell me more",
            empty: "My courses, coaching sessions and products are coming soon. If one interests you, write to me.",
            kind: {
                curso: "Course",
                asesoria: "Coaching",
                hotmart: "Online course",
                ingles: "English conversations",
                merch: "Product"
            },
            modalities: {
                presencial: "In person",
                online: "Online",
                hibrido: "In person and online"
            },
            facts: {
                modality: "Format",
                duration: "Length",
                schedule: "Dates",
                place: "Where",
                price: "Price"
            },
            audience: "Who it's for",
            outcomes: "What you'll learn",
            program: "Programme",
            includes: "Includes",
            see: "See the course",
            back: "All courses",
            others: "You might also like",
            questions: "Questions? Write to me",
            details: "Course details"
        },
        news: {
            title: "News",
            lede: "News, articles and thoughts on my work and the things that interest me.",
            sections: "Sections",
            all: "All",
            empty: "The first stories are coming soon.",
            more: "More news",
            back: "All news",
            by: "By",
            readTime: "{n} min read",
            updated: "Updated",
            share: "Share",
            copyLink: "Copy link",
            copied: "Link copied",
            related: "Keep reading",
            homeTitle: "Latest news",
            homeAll: "All news",
            read: "Read the story",
            photo: "Photo",
            photos: "Photos",
            watchInstagram: "View on Instagram",
            inSpanish: "In Spanish",
            onlySpanish: "This story is only available in Spanish.",
            count: {
                one: "1 story",
                other: "{n} stories"
            }
        },
        notFound: {
            title: "This page doesn't exist.",
            body: "The link may have changed.",
            home: "Back to home"
        },
        footer: {
            role: "Journalist · Voice artist · Host",
            rights: "© 2026 Rocío Araya"
        },
        player: {
            play: "Play",
            pause: "Pause",
            seek: "Demo position",
            close: "Close video",
            watch: "Watch on YouTube",
            open: "Open"
        }
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/app/i18n.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Localised routes. Folders under app/(site)/[lang] use the Spanish slug; the proxy maps the English slug onto it.
// Spanish lives at the root (/periodismo), English under /en (/en/journalism).
__turbopack_context__.s([
    "HTML_LANG",
    ()=>HTML_LANG,
    "LOCALES",
    ()=>LOCALES,
    "MOVED",
    ()=>MOVED,
    "OG_LOCALE",
    ()=>OG_LOCALE,
    "ON_HOME",
    ()=>ON_HOME,
    "ROUTES",
    ()=>ROUTES,
    "SECTION_SEG",
    ()=>SECTION_SEG,
    "anchorId",
    ()=>anchorId,
    "href",
    ()=>href,
    "isLang",
    ()=>isLang,
    "keyForSegment",
    ()=>keyForSegment,
    "parsePath",
    ()=>parsePath,
    "sectionHref",
    ()=>sectionHref
]);
const LOCALES = [
    "es",
    "en"
];
const isLang = (value)=>LOCALES.includes(value);
const ROUTES = {
    home: {
        es: "",
        en: ""
    },
    voces: {
        es: "mis-voces",
        en: "my-voices"
    },
    periodismo: {
        es: "periodismo",
        en: "journalism"
    },
    locucion: {
        es: "locucion",
        en: "voice-over"
    },
    conduccion: {
        es: "conduccion",
        en: "hosting"
    },
    marcas: {
        es: "marcas",
        en: "brands"
    },
    sobreMi: {
        es: "sobre-mi",
        en: "about"
    },
    portfolio: {
        es: "portfolio",
        en: "portfolio"
    },
    contacto: {
        es: "creemos-juntos",
        en: "lets-create"
    },
    cursos: {
        es: "cursos",
        en: "courses"
    },
    noticias: {
        es: "noticias",
        en: "news"
    }
};
const ON_HOME = [
    "sobreMi"
];
const MOVED = {
    "voces-escritas": "noticias",
    writing: "noticias"
};
const SECTION_SEG = {
    es: "seccion",
    en: "section"
};
const anchorId = (lang, key)=>ROUTES[key][lang];
const KEYS = Object.keys(ROUTES);
_c = KEYS;
function href(lang, key, rest) {
    if (ON_HOME.includes(key)) return `${href(lang, "home")}#${anchorId(lang, key)}`;
    // A news section's sub-path is translated too, so a link rebuilt in the other language still lands.
    if (key === "noticias" && rest) rest = rest.replace(/^(seccion|section)\//, `${SECTION_SEG[lang]}/`);
    const parts = [
        lang === "en" ? "en" : "",
        ROUTES[key][lang],
        rest ?? ""
    ].filter(Boolean);
    return `/${parts.join("/")}`;
}
function keyForSegment(segment) {
    return KEYS.find((k)=>ROUTES[k].es === segment || ROUTES[k].en === segment) ?? null;
}
function parsePath(pathname) {
    const segs = pathname.split("/").filter(Boolean);
    let lang = "es";
    if (segs[0] && isLang(segs[0])) lang = segs.shift();
    const first = segs.shift() ?? "";
    const key = first === "" ? "home" : keyForSegment(first);
    return {
        lang,
        key,
        rest: segs.join("/")
    };
}
const HTML_LANG = {
    es: "es-AR",
    en: "en"
};
const OG_LOCALE = {
    es: "es_AR",
    en: "en_US"
};
const sectionHref = (lang, slug)=>href(lang, "noticias", `${SECTION_SEG[lang]}/${slug}`);
var _c;
__turbopack_context__.k.register(_c, "KEYS");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);})()

//# sourceMappingURL=app_0j8-h_oe89teo._.js.map