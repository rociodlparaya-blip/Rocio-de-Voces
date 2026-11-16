module.exports = [
(()=>{"use strict";return[
"[project]/app/(site)/[lang]/marcas/page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "generateMetadata",
    ()=>generateMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$area$2d$page$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/area-page.tsx [app-rsc] (ecmascript)");
;
const { generateMetadata, Page } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$area$2d$page$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["makeAreaPage"])("marcas");
;
const __TURBOPACK__default__export__ = Page;
}),
"[project]/app/apple-icon.png.mjs { IMAGE => \"[project]/app/apple-icon.png (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$apple$2d$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/app/apple-icon.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$apple$2d$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 180,
    height: 180
};
}),
"[project]/app/components/area-page.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "makeAreaPage",
    ()=>makeAreaPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/content/data.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/content/meta.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/content/text.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/i18n.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$area$2d$view$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/area-view.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
function makeAreaPage(key) {
    async function generateMetadata({ params }) {
        const { lang } = await params;
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isLang"])(lang)) return {};
        const [area, settings] = await Promise.all([
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getArea"])(key),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettings"])()
        ]);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$meta$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["pageMeta"])({
            lang,
            key: key,
            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(area?.title, lang),
            description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(area?.summary, lang),
            settings
        });
    }
    async function Page({ params }) {
        const { lang } = await params;
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isLang"])(lang)) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
        const [area, works, areas, settings, instagram] = await Promise.all([
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getArea"])(key),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getWorksByArea"])(key),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getAreas"])(),
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getSettings"])(),
            key === "marcas" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getInstagram"])() : null
        ]);
        if (!area) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$area$2d$view$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AreaView"], {
            lang: lang,
            area: area,
            works: works,
            areas: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["sortAreas"])(areas),
            settings: settings,
            instagram: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["brandStats"])(area, instagram ?? (key === "marcas" ? {
                username: "rociodevoces",
                followers: 29600,
                posts: 551,
                reach: 276900,
                views: 665700,
                accountsEngaged: 27000,
                interactions: 12500,
                reelViews: 47300,
                engagement: 2.7,
                countries: [
                    {
                        key: "AR",
                        share: 0.797
                    },
                    {
                        key: "US",
                        share: 0.05
                    },
                    {
                        key: "ES",
                        share: 0.027
                    },
                    {
                        key: "MX",
                        share: 0.014
                    }
                ],
                cities: [],
                ages: [
                    {
                        key: "18-24",
                        share: 0.099
                    },
                    {
                        key: "25-34",
                        share: 0.203
                    },
                    {
                        key: "35-44",
                        share: 0.213
                    },
                    {
                        key: "45-54",
                        share: 0.217
                    },
                    {
                        key: "55-64",
                        share: 0.156
                    },
                    {
                        key: "65+",
                        share: 0.112
                    }
                ],
                gender: {
                    female: 0.552,
                    male: 0.448
                },
                periodDays: 30,
                syncedAt: "2026-11-08T10:00:00Z"
            } : null))
        }, void 0, false, {
            fileName: "[project]/app/components/area-page.tsx",
            lineNumber: 38,
            columnNumber: 7
        }, this);
    }
    return {
        generateMetadata,
        Page
    };
}
}),
"[project]/app/components/area-view.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AreaView",
    ()=>AreaView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/content/data.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/content/text.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$ui$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/content/ui.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$work$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/content/work.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/i18n.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$blocks$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/blocks.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$demos$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/demos.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$instagram$2d$stats$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/instagram-stats.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/icons.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$media$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/media.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$sanity$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/components/sanity-image.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
;
const CATEGORY_ORDER = [
    "comercial",
    "institucional",
    "narracion",
    "otros",
    "sin"
];
function AreaView({ lang, area, works, areas, settings, instagram: ig = null }) {
    const t = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$ui$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ui"][lang];
    const key = area.key;
    const services = (area.services ?? []).map((s)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(s, lang)).filter(Boolean);
    const demoWorks = works.filter((w)=>w.format === "audio" && w.audioUrl);
    const hireHref = `${(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["href"])(lang, "contacto")}?tipo=${key}`;
    const highlight = area.highlight?.title?.es ? area.highlight : null;
    // A piece already shown in the header photo or the highlight is not listed again below.
    const featured = highlight?.work ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$work$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toItem"])(highlight.work, lang) : null;
    const shown = new Set([
        area.image?.asset?._ref,
        highlight?.image?.asset?._ref
    ].filter(Boolean));
    const items = works.filter((w)=>w._id !== highlight?.work?._id && !(w.image?.asset?._ref && shown.has(w.image.asset._ref)) && !(highlight?.url && w.url === highlight.url)).map((w)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$work$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toItem"])(w, lang)).filter(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$work$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isVisual"]);
    const player = {
        play: t.player.play,
        pause: t.player.pause,
        seek: t.player.seek
    };
    const intro = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["paragraphs"])(area.intro, lang);
    const [lead, rest] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["splitTitle"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(area.title, lang), (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(area.concept, lang));
    const byCategory = CATEGORY_ORDER.map((c)=>({
            c,
            demos: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["toDemos"])(demoWorks.filter((w)=>c === "sin" ? !w.voiceCategory : w.voiceCategory === c), lang)
        })).filter((g)=>g.demos.length > 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "estudio estudio--area",
                "data-area": key,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    className: "area-head",
                    "data-has-image": !!area.image,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "area-copy",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    children: [
                                        lead,
                                        rest && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                    children: rest
                                                }, void 0, false, {
                                                    fileName: "[project]/app/components/area-view.tsx",
                                                    lineNumber: 79,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/components/area-view.tsx",
                                            lineNumber: 77,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/components/area-view.tsx",
                                    lineNumber: 74,
                                    columnNumber: 11
                                }, this),
                                intro.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "lede",
                                        children: p
                                    }, p, false, {
                                        fileName: "[project]/app/components/area-view.tsx",
                                        lineNumber: 84,
                                        columnNumber: 13
                                    }, this)),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(area.audience, lang) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "area-audience",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(area.audience, lang)
                                }, void 0, false, {
                                    fileName: "[project]/app/components/area-view.tsx",
                                    lineNumber: 88,
                                    columnNumber: 39
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(area.languages, lang) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "area-langs",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "langs-tag",
                                            "aria-hidden": "true",
                                            children: "ES · EN"
                                        }, void 0, false, {
                                            fileName: "[project]/app/components/area-view.tsx",
                                            lineNumber: 91,
                                            columnNumber: 15
                                        }, this),
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(area.languages, lang)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/components/area-view.tsx",
                                    lineNumber: 90,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "actions",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            className: "btn btn--primary",
                                            href: hireHref,
                                            children: [
                                                t.area.hire,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ArrowRightIcon"], {}, void 0, false, {
                                                    fileName: "[project]/app/components/area-view.tsx",
                                                    lineNumber: 100,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/components/area-view.tsx",
                                            lineNumber: 98,
                                            columnNumber: 13
                                        }, this),
                                        byCategory.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            className: "btn",
                                            href: "#demos",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PlayIcon"], {}, void 0, false, {
                                                    fileName: "[project]/app/components/area-view.tsx",
                                                    lineNumber: 104,
                                                    columnNumber: 17
                                                }, this),
                                                t.area.listenDemos
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/components/area-view.tsx",
                                            lineNumber: 103,
                                            columnNumber: 15
                                        }, this),
                                        key === "marcas" && area.mediaKitUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            className: "btn",
                                            href: area.mediaKitUrl,
                                            target: "_blank",
                                            rel: "noreferrer",
                                            children: [
                                                t.home.mediaKit,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ArrowIcon"], {}, void 0, false, {
                                                    fileName: "[project]/app/components/area-view.tsx",
                                                    lineNumber: 111,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/components/area-view.tsx",
                                            lineNumber: 109,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/components/area-view.tsx",
                                    lineNumber: 97,
                                    columnNumber: 11
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/area-view.tsx",
                            lineNumber: 73,
                            columnNumber: 9
                        }, this),
                        area.image ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                            className: "area-media",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "area-photo",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$sanity$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SanityImg"], {
                                        image: area.image,
                                        alt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(area.imageAlt, lang),
                                        sizes: "(max-width: 900px) 92vw, 40vw",
                                        fill: true,
                                        preload: true
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/area-view.tsx",
                                        lineNumber: 119,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/app/components/area-view.tsx",
                                    lineNumber: 118,
                                    columnNumber: 13
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(area.imageCaption, lang) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(area.imageCaption, lang)
                                }, void 0, false, {
                                    fileName: "[project]/app/components/area-view.tsx",
                                    lineNumber: 121,
                                    columnNumber: 45
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/area-view.tsx",
                            lineNumber: 117,
                            columnNumber: 11
                        }, this) : services.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                            className: "area-services area-services--side",
                            "aria-labelledby": "services-title",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    id: "services-title",
                                    className: "list-head",
                                    children: t.area.services
                                }, void 0, false, {
                                    fileName: "[project]/app/components/area-view.tsx",
                                    lineNumber: 126,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                    className: "serif-list",
                                    children: services.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            children: s
                                        }, s, false, {
                                            fileName: "[project]/app/components/area-view.tsx",
                                            lineNumber: 131,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/app/components/area-view.tsx",
                                    lineNumber: 129,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/area-view.tsx",
                            lineNumber: 125,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/components/area-view.tsx",
                    lineNumber: 72,
                    columnNumber: 7
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/components/area-view.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, this),
            area.image && services.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "block area-services",
                "aria-labelledby": "services-title",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "services-title",
                        className: "list-head",
                        children: t.area.services
                    }, void 0, false, {
                        fileName: "[project]/app/components/area-view.tsx",
                        lineNumber: 142,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "serif-list serif-list--cols",
                        children: services.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: s
                            }, s, false, {
                                fileName: "[project]/app/components/area-view.tsx",
                                lineNumber: 147,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/area-view.tsx",
                        lineNumber: 145,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/area-view.tsx",
                lineNumber: 141,
                columnNumber: 9
            }, this),
            highlight && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "highlight",
                "aria-labelledby": "highlight-title",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "highlight-inner",
                    children: [
                        featured ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "highlight-media highlight-media--work",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$media$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["WorkTile"], {
                                item: featured,
                                labels: t.player,
                                sizes: "(max-width: 900px) 92vw, 52vw"
                            }, void 0, false, {
                                fileName: "[project]/app/components/area-view.tsx",
                                lineNumber: 158,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/components/area-view.tsx",
                            lineNumber: 157,
                            columnNumber: 15
                        }, this) : highlight.image && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                            className: "highlight-media",
                            children: highlight.url ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: highlight.url,
                                target: "_blank",
                                rel: "noreferrer",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$sanity$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SanityImg"], {
                                    image: highlight.image,
                                    alt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(highlight.imageAlt, lang),
                                    sizes: "(max-width: 900px) 92vw, 52vw"
                                }, void 0, false, {
                                    fileName: "[project]/app/components/area-view.tsx",
                                    lineNumber: 165,
                                    columnNumber: 23
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/components/area-view.tsx",
                                lineNumber: 164,
                                columnNumber: 21
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$sanity$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SanityImg"], {
                                image: highlight.image,
                                alt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(highlight.imageAlt, lang),
                                sizes: "(max-width: 900px) 92vw, 52vw"
                            }, void 0, false, {
                                fileName: "[project]/app/components/area-view.tsx",
                                lineNumber: 172,
                                columnNumber: 21
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/components/area-view.tsx",
                            lineNumber: 162,
                            columnNumber: 17
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "highlight-copy",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    id: "highlight-title",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(highlight.title, lang)
                                }, void 0, false, {
                                    fileName: "[project]/app/components/area-view.tsx",
                                    lineNumber: 178,
                                    columnNumber: 15
                                }, this),
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["paragraphs"])(highlight.body, lang).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: p
                                    }, p, false, {
                                        fileName: "[project]/app/components/area-view.tsx",
                                        lineNumber: 180,
                                        columnNumber: 17
                                    }, this)),
                                highlight.url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    className: "btn",
                                    href: highlight.url,
                                    target: "_blank",
                                    rel: "noreferrer",
                                    children: [
                                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(highlight.linkLabel, lang) || t.player.watch,
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ArrowIcon"], {}, void 0, false, {
                                            fileName: "[project]/app/components/area-view.tsx",
                                            lineNumber: 185,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/components/area-view.tsx",
                                    lineNumber: 183,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/components/area-view.tsx",
                            lineNumber: 177,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/components/area-view.tsx",
                    lineNumber: 155,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/components/area-view.tsx",
                lineNumber: 154,
                columnNumber: 9
            }, this),
            byCategory.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "block",
                id: "demos",
                "aria-labelledby": "demos-title",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$blocks$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SectionHead"], {
                        id: "demos-title",
                        title: t.area.demosTitle,
                        lede: t.area.demosLede
                    }, void 0, false, {
                        fileName: "[project]/app/components/area-view.tsx",
                        lineNumber: 195,
                        columnNumber: 11
                    }, this),
                    byCategory.map((g)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "demo-group",
                            children: [
                                byCategory.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "list-head",
                                    children: g.c === "sin" ? t.voiceCategories.otros : t.voiceCategories[g.c]
                                }, void 0, false, {
                                    fileName: "[project]/app/components/area-view.tsx",
                                    lineNumber: 199,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$demos$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["DemoList"], {
                                    demos: g.demos,
                                    labels: player
                                }, void 0, false, {
                                    fileName: "[project]/app/components/area-view.tsx",
                                    lineNumber: 201,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, g.c, true, {
                            fileName: "[project]/app/components/area-view.tsx",
                            lineNumber: 197,
                            columnNumber: 13
                        }, this)),
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(area.equipment, lang) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "equipment",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "list-head",
                                children: t.area.equipment
                            }, void 0, false, {
                                fileName: "[project]/app/components/area-view.tsx",
                                lineNumber: 206,
                                columnNumber: 15
                            }, this),
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["paragraphs"])(area.equipment, lang).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: p
                                }, p, false, {
                                    fileName: "[project]/app/components/area-view.tsx",
                                    lineNumber: 208,
                                    columnNumber: 17
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/area-view.tsx",
                        lineNumber: 205,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/area-view.tsx",
                lineNumber: 194,
                columnNumber: 9
            }, this),
            key === "marcas" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "block",
                "aria-labelledby": "networks-title",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$blocks$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SectionHead"], {
                        id: "networks-title",
                        title: t.brands.networks,
                        lede: ig || (area.metrics ?? []).length ? undefined : t.brands.metricsEmpty
                    }, void 0, false, {
                        fileName: "[project]/app/components/area-view.tsx",
                        lineNumber: 217,
                        columnNumber: 11
                    }, this),
                    ig && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$instagram$2d$stats$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["InstagramPanel"], {
                        stats: ig,
                        lang: lang
                    }, void 0, false, {
                        fileName: "[project]/app/components/area-view.tsx",
                        lineNumber: 222,
                        columnNumber: 18
                    }, this),
                    !ig && (area.metrics ?? []).length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "metrics",
                        children: area.metrics.map((m, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        className: "tnum",
                                        children: m.value
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/area-view.tsx",
                                        lineNumber: 227,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(m.label, lang),
                                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(m.period, lang)
                                        ].filter(Boolean).join(" · ")
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/area-view.tsx",
                                        lineNumber: 228,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/app/components/area-view.tsx",
                                lineNumber: 226,
                                columnNumber: 17
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/area-view.tsx",
                        lineNumber: 224,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$blocks$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["SocialList"], {
                        socials: (settings?.socials ?? []).filter((s)=>[
                                "instagram",
                                "facebook",
                                "youtube",
                                "tiktok",
                                "mediakit"
                            ].includes(s.platform))
                    }, void 0, false, {
                        fileName: "[project]/app/components/area-view.tsx",
                        lineNumber: 233,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/area-view.tsx",
                lineNumber: 216,
                columnNumber: 9
            }, this),
            items.length > 0 && // A single piece sits beside its heading instead of leaving an empty track.
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: `block area-work${items.length === 1 ? " area-work--single" : ""}`,
                "aria-labelledby": "work-title",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "area-work-head",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                id: "work-title",
                                className: "list-head",
                                children: t.area.work
                            }, void 0, false, {
                                fileName: "[project]/app/components/area-view.tsx",
                                lineNumber: 245,
                                columnNumber: 13
                            }, this),
                            items.length === 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                className: "link-arrow",
                                href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["href"])(lang, "portfolio"),
                                children: [
                                    t.home.reelAll,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$icons$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ArrowIcon"], {}, void 0, false, {
                                        fileName: "[project]/app/components/area-view.tsx",
                                        lineNumber: 251,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/area-view.tsx",
                                lineNumber: 249,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/area-view.tsx",
                        lineNumber: 244,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$media$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TileGrid"], {
                        items: items,
                        labels: t.player
                    }, void 0, false, {
                        fileName: "[project]/app/components/area-view.tsx",
                        lineNumber: 255,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/area-view.tsx",
                lineNumber: 243,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "block",
                "aria-labelledby": "others-title",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        id: "others-title",
                        className: "list-head",
                        children: t.area.otherAreas
                    }, void 0, false, {
                        fileName: "[project]/app/components/area-view.tsx",
                        lineNumber: 260,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$blocks$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AreaIndex"], {
                        lang: lang,
                        areas: areas,
                        exclude: key
                    }, void 0, false, {
                        fileName: "[project]/app/components/area-view.tsx",
                        lineNumber: 263,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/area-view.tsx",
                lineNumber: 259,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$blocks$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ContactBand"], {
                lang: lang,
                settings: settings,
                tipo: key,
                title: t.area.closeTitle,
                lede: t.area.closeLede
            }, void 0, false, {
                fileName: "[project]/app/components/area-view.tsx",
                lineNumber: 266,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/area-view.tsx",
        lineNumber: 69,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/components/demos.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DemoList",
    ()=>DemoList
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const DemoList = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call DemoList() from the server but DemoList is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/components/demos.tsx", "DemoList");
}),
"[project]/app/components/demos.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$demos$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/app/components/demos.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$demos$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/app/components/instagram-stats.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "InstagramPanel",
    ()=>InstagramPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/content/text.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$ui$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/content/ui.ts [app-rsc] (ecmascript)");
;
;
;
/**
 * Her Instagram numbers as a small product dashboard, in the grid language of "Últimas noticias":
 * one bordered grid split by hairlines. Four figures on top, her audience below (where her followers
 * are, gender, age). Everything comes from Instagram through the daily sync; a number Instagram did
 * not give is left out, never filled in.
 */ const locale = (lang)=>lang === "es" ? "es-AR" : "en-US";
// "29,6 mil", as she would say it (es-AR shortens to "k"); "29.6K" in English.
const compact = (n, lang)=>new Intl.NumberFormat(lang === "es" ? "es" : "en-US", {
        notation: "compact",
        maximumFractionDigits: 1
    }).format(n);
const percent = (share, lang, digits = 0)=>new Intl.NumberFormat(locale(lang), {
        style: "percent",
        maximumFractionDigits: digits
    }).format(share);
function countryName(code, lang) {
    try {
        return new Intl.DisplayNames([
            locale(lang)
        ], {
            type: "region"
        }).of(code) ?? code;
    } catch  {
        return code;
    }
}
function Bars({ rows, label }) {
    const top = Math.max(...rows.map((r)=>r.share));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
        className: "ig-bars",
        "aria-label": label,
        children: rows.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                style: {
                    "--p": r.share / top
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ig-bar-name",
                        children: r.name
                    }, void 0, false, {
                        fileName: "[project]/app/components/instagram-stats.tsx",
                        lineNumber: 53,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ig-bar-pct tnum",
                        children: r.pct
                    }, void 0, false, {
                        fileName: "[project]/app/components/instagram-stats.tsx",
                        lineNumber: 54,
                        columnNumber: 11
                    }, this)
                ]
            }, r.name, true, {
                fileName: "[project]/app/components/instagram-stats.tsx",
                lineNumber: 49,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/app/components/instagram-stats.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
function InstagramPanel({ stats, lang }) {
    const t = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$ui$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ui"][lang].brands.ig;
    const days = String(stats.periodDays ?? 30);
    const n = (s)=>s.replace("{n}", days);
    const candidates = [
        {
            label: t.followers,
            value: compact(stats.followers, lang),
            sub: stats.posts ? t.posts.replace("{n}", compact(stats.posts, lang)) : ""
        },
        stats.reach != null && {
            label: t.reach,
            value: compact(stats.reach, lang),
            sub: n(t.inPeriod)
        },
        stats.reelViews != null && {
            label: t.reelViews,
            value: compact(stats.reelViews, lang),
            sub: t.reelViewsSub
        },
        stats.engagement != null && {
            label: t.engagement,
            value: percent(stats.engagement / 100, lang, 1),
            sub: t.engagementSub
        },
        stats.views != null && {
            label: t.views,
            value: compact(stats.views, lang),
            sub: n(t.inPeriod)
        },
        stats.accountsEngaged != null && {
            label: t.accountsEngaged,
            value: compact(stats.accountsEngaged, lang),
            sub: n(t.inPeriod)
        }
    ];
    const figures = candidates.filter((f)=>Boolean(f)).slice(0, 4);
    const countries = (stats.countries ?? []).slice(0, 4).map((c)=>({
            name: countryName(c.key, lang),
            share: c.share,
            pct: percent(c.share, lang)
        }));
    const ages = (stats.ages ?? []).filter((a)=>a.share >= 0.01).map((a)=>({
            name: a.key.replace("-", "–"),
            share: a.share,
            pct: percent(a.share, lang)
        }));
    const g = stats.gender;
    const genderTotal = g ? g.female + g.male : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "ig",
        "data-figures": figures.length,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ig-head",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "ig-source",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "ig-dot",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/app/components/instagram-stats.tsx",
                                lineNumber: 131,
                                columnNumber: 11
                            }, this),
                            "Instagram ·",
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: `https://www.instagram.com/${stats.username}/`,
                                target: "_blank",
                                rel: "noreferrer",
                                children: [
                                    "@",
                                    stats.username
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/instagram-stats.tsx",
                                lineNumber: 133,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/instagram-stats.tsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "ig-when",
                        children: [
                            n(t.period),
                            " · ",
                            t.updated,
                            " ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["formatNewsDate"])(stats.syncedAt, lang)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/instagram-stats.tsx",
                        lineNumber: 141,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/instagram-stats.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ig-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                        className: "ig-figures",
                        children: figures.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ig-cell ig-figure",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        children: f.label
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/instagram-stats.tsx",
                                        lineNumber: 150,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "ig-value tnum",
                                        children: f.value
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/instagram-stats.tsx",
                                        lineNumber: 151,
                                        columnNumber: 15
                                    }, this),
                                    f.sub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "ig-sub",
                                        children: f.sub
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/instagram-stats.tsx",
                                        lineNumber: 152,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, f.label, true, {
                                fileName: "[project]/app/components/instagram-stats.tsx",
                                lineNumber: 149,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/components/instagram-stats.tsx",
                        lineNumber: 147,
                        columnNumber: 9
                    }, this),
                    (countries.length > 0 || genderTotal > 0 || ages.length > 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "ig-audience",
                        children: [
                            countries.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ig-cell ig-countries",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "ig-label",
                                        children: t.countries
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/instagram-stats.tsx",
                                        lineNumber: 161,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Bars, {
                                        rows: countries,
                                        label: t.countries
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/instagram-stats.tsx",
                                        lineNumber: 162,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/instagram-stats.tsx",
                                lineNumber: 160,
                                columnNumber: 15
                            }, this),
                            g && genderTotal > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ig-cell ig-gender",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "ig-label",
                                        children: t.gender
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/instagram-stats.tsx",
                                        lineNumber: 167,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "ig-split",
                                        style: {
                                            "--f": g.female / genderTotal
                                        },
                                        role: "img",
                                        "aria-label": `${t.women} ${percent(g.female, lang)}, ${t.men} ${percent(g.male, lang)}`
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/instagram-stats.tsx",
                                        lineNumber: 168,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "ig-split-legend tnum",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "ig-key ig-key--f",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/instagram-stats.tsx",
                                                        lineNumber: 178,
                                                        columnNumber: 21
                                                    }, this),
                                                    t.women,
                                                    " ",
                                                    percent(g.female, lang)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/instagram-stats.tsx",
                                                lineNumber: 177,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "ig-key ig-key--m",
                                                        "aria-hidden": "true"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/components/instagram-stats.tsx",
                                                        lineNumber: 182,
                                                        columnNumber: 21
                                                    }, this),
                                                    t.men,
                                                    " ",
                                                    percent(g.male, lang)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/components/instagram-stats.tsx",
                                                lineNumber: 181,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/components/instagram-stats.tsx",
                                        lineNumber: 176,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/instagram-stats.tsx",
                                lineNumber: 166,
                                columnNumber: 15
                            }, this),
                            ages.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "ig-cell ig-ages",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "ig-label",
                                        children: t.ages
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/instagram-stats.tsx",
                                        lineNumber: 190,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Bars, {
                                        rows: ages,
                                        label: t.ages
                                    }, void 0, false, {
                                        fileName: "[project]/app/components/instagram-stats.tsx",
                                        lineNumber: 191,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/components/instagram-stats.tsx",
                                lineNumber: 189,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/components/instagram-stats.tsx",
                        lineNumber: 158,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/components/instagram-stats.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/components/instagram-stats.tsx",
        lineNumber: 128,
        columnNumber: 5
    }, this);
}
}),
"[project]/app/components/media.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TileGrid",
    ()=>TileGrid,
    "WorkTile",
    ()=>WorkTile
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const TileGrid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call TileGrid() from the server but TileGrid is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/components/media.tsx", "TileGrid");
const WorkTile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call WorkTile() from the server but WorkTile is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/components/media.tsx", "WorkTile");
}),
"[project]/app/components/media.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$media$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/app/components/media.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$media$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/app/components/sanity-image.tsx [app-rsc] (client reference proxy)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SanityImg",
    ()=>SanityImg
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const SanityImg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call SanityImg() from the server but SanityImg is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/components/sanity-image.tsx", "SanityImg");
}),
"[project]/app/components/sanity-image.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$sanity$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/app/components/sanity-image.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$components$2f$sanity$2d$image$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),
"[project]/app/content/work.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isVisual",
    ()=>isVisual,
    "toItem",
    ()=>toItem
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$sanity$2f$lib$2f$image$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/sanity/lib/image.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/content/text.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$ui$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/content/ui.ts [app-rsc] (ecmascript)");
;
;
;
function toItem(w, lang) {
    const t = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$ui$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ui"][lang];
    const yt = w.format === "youtube" ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["youtubeId"])(w.youtubeUrl) : null;
    const size = w.image ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$sanity$2f$lib$2f$image$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["imageSize"])(w.image) : null;
    const ratio = size ? size.width / size.height : w.format === "audio" ? 1 : 16 / 9;
    return {
        id: w._id,
        area: w.area,
        format: w.format,
        kind: t.areaNames[w.area] ?? "",
        title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(w.title, lang),
        credits: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(w.credits, lang),
        description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(w.description, lang),
        image: w.image,
        imageAlt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(w.imageAlt, lang) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$content$2f$text$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["tr"])(w.title, lang),
        ratio,
        poster: w.image ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$sanity$2f$lib$2f$image$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["imageUrl"])(w.image).width(1280).url() : yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : null,
        videoUrl: w.videoUrl,
        audioUrl: w.audioUrl,
        youtube: yt,
        url: w.format === "youtube" ? w.youtubeUrl : w.url,
        languages: (w.languages ?? []).map((l)=>t.langTags[l]),
        voiceCategory: w.voiceCategory
    };
}
const isVisual = (w)=>w.format !== "audio";
}),
"[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/app/favicon.ico (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 48,
    height: 48
};
}),
"[project]/app/icon.png.mjs { IMAGE => \"[project]/app/icon.png (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/app/icon.png (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$icon$2e$png__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 512,
    height: 512
};
}),
]})(),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/(site)/[lang]/marcas/page.tsx [app-rsc] (ecmascript, Next.js Server Component)", (function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/(site)/[lang]/marcas/page.tsx [app-rsc] (ecmascript)"));
}),
"[project]/app/apple-icon.png (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/apple-icon.3bu057x85ib59.png" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),
"[project]/app/favicon.ico (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/favicon.2h_au16t3o7eu.ico" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),
"[project]/app/icon.png (static in ecmascript, tag client)", ((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/icon.3x0sq2a5lead5.png" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__01snhg1byc8e2._.js.map