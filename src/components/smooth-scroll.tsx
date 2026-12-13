"use client";

import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { ReactNode, useEffect, useRef } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollProps {
    children: ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
    const reducedMotion = useReducedMotion();
    const lenisRef = useRef<LenisRef>(null);

    // One clock for everything: GSAP's ticker drives Lenis, and Lenis tells ScrollTrigger when it moved.
    useLenis(ScrollTrigger.update);
    useEffect(() => {
        const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(0);
        return () => gsap.ticker.remove(update);
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <ReactLenis
                root
                ref={lenisRef}
                options={{
                    autoRaf: false,
                    lerp: 0.1,
                    smoothWheel: !reducedMotion,
                }}
            >
                {children}
            </ReactLenis>
        </MotionConfig>
    );
}

// Re-export hook for easy access in other components
export { useLenis } from "lenis/react";
