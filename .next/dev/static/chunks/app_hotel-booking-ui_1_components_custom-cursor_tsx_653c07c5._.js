(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/app/hotel-booking-ui_1/components/custom-cursor.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CustomCursor",
    ()=>CustomCursor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hotel$2d$booking$2d$ui_1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hotel-booking-ui_1/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hotel$2d$booking$2d$ui_1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/hotel-booking-ui_1/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function CustomCursor() {
    _s();
    const cursorRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hotel$2d$booking$2d$ui_1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hotel$2d$booking$2d$ui_1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CustomCursor.useEffect": ()=>{
            const cursor = cursorRef.current;
            if (!cursor) return;
            let mouseX = 0;
            let mouseY = 0;
            let cursorX = 0;
            let cursorY = 0;
            let animationFrameId;
            const updateMousePosition = {
                "CustomCursor.useEffect.updateMousePosition": (e)=>{
                    mouseX = e.clientX;
                    mouseY = e.clientY;
                }
            }["CustomCursor.useEffect.updateMousePosition"];
            const animateCursor = {
                "CustomCursor.useEffect.animateCursor": ()=>{
                    cursorX += (mouseX - cursorX) * 0.2;
                    cursorY += (mouseY - cursorY) * 0.2;
                    if (cursor) {
                        cursor.style.left = `${cursorX}px`;
                        cursor.style.top = `${cursorY}px`;
                    }
                    animationFrameId = requestAnimationFrame(animateCursor);
                }
            }["CustomCursor.useEffect.animateCursor"];
            const handleHover = {
                "CustomCursor.useEffect.handleHover": (e)=>{
                    const target = e.target;
                    // Check if target is an element and try to match selectors
                    if (target && target.matches && target.matches('button, a, [role="button"], .room-card, .cta-button')) {
                        cursor.classList.add("hover");
                    } else {
                        cursor.classList.remove("hover");
                    }
                }
            }["CustomCursor.useEffect.handleHover"];
            document.addEventListener("mousemove", updateMousePosition);
            // Using mouseover for bubbling events effectively or capture phase on mouseenter if needed.
            // The original code used mouseenter with capture=true.
            // 'mouseover' bubbles, so it's easier to verify targets.
            document.addEventListener("mouseover", handleHover);
            // Start animation
            animateCursor();
            return ({
                "CustomCursor.useEffect": ()=>{
                    document.removeEventListener("mousemove", updateMousePosition);
                    document.removeEventListener("mouseover", handleHover);
                    cancelAnimationFrame(animationFrameId);
                }
            })["CustomCursor.useEffect"];
        }
    }["CustomCursor.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$hotel$2d$booking$2d$ui_1$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: cursorRef,
        id: "custom-cursor",
        className: "custom-cursor"
    }, void 0, false, {
        fileName: "[project]/app/hotel-booking-ui_1/components/custom-cursor.tsx",
        lineNumber: 61,
        columnNumber: 12
    }, this);
}
_s(CustomCursor, "BAOXNtFTrLv46f15Gc0vVLC8KO4=");
_c = CustomCursor;
var _c;
__turbopack_context__.k.register(_c, "CustomCursor");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=app_hotel-booking-ui_1_components_custom-cursor_tsx_653c07c5._.js.map