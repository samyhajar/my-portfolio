"use client";

import { ReactLenis } from "lenis/react";
import { ReactNode } from "react";
import { MotionConfig, useReducedMotion } from "framer-motion";

interface SmoothScrollProps {
    children: ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
    const reducedMotion = useReducedMotion();
    return (
        <MotionConfig reducedMotion="user">
            <ReactLenis
                root
                options={{
                    lerp: 0.1,
                    duration: 1.5,
                    smoothWheel: !reducedMotion,
                    wheelMultiplier: 1,
                    touchMultiplier: 2,
                }}
            >
                {children}
            </ReactLenis>
        </MotionConfig>
    );
}

// Re-export hook for easy access in other components
export { useLenis } from "lenis/react";
