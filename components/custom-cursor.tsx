"use client"

import { useEffect, useRef } from "react"

export function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const cursor = cursorRef.current
        if (!cursor) return

        let mouseX = 0
        let mouseY = 0
        let cursorX = 0
        let cursorY = 0
        let animationFrameId: number

        const updateMousePosition = (e: MouseEvent) => {
            mouseX = e.clientX
            mouseY = e.clientY
        }

        const animateCursor = () => {
            cursorX += (mouseX - cursorX) * 0.2
            cursorY += (mouseY - cursorY) * 0.2

            if (cursor) {
                cursor.style.left = `${cursorX}px`
                cursor.style.top = `${cursorY}px`
            }

            animationFrameId = requestAnimationFrame(animateCursor)
        }

        const handleHover = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            // Check if target is an element and try to match selectors
            if (target && target.matches && target.matches('button, a, [role="button"], .room-card, .cta-button')) {
                cursor.classList.add("hover")
            } else {
                cursor.classList.remove("hover")
            }
        }

        document.addEventListener("mousemove", updateMousePosition)
        // Using mouseover for bubbling events effectively or capture phase on mouseenter if needed.
        // The original code used mouseenter with capture=true.
        // 'mouseover' bubbles, so it's easier to verify targets.
        document.addEventListener("mouseover", handleHover)

        // Start animation
        animateCursor()

        return () => {
            document.removeEventListener("mousemove", updateMousePosition)
            document.removeEventListener("mouseover", handleHover)
            cancelAnimationFrame(animationFrameId)
        }
    }, [])

    return <div ref={cursorRef} id="custom-cursor" className="custom-cursor" />
}
