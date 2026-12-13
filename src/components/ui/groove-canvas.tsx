"use client";

import { useEffect, useRef } from "react";

const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

// The surface of a record seen from above: 11 tracks (one per released project),
// and a streak of lamp light that swings to wherever the pointer is.
const FRAGMENT = `
precision highp float;
uniform vec2 uRes;
uniform vec2 uLight;

void main() {
  float h = uRes.y;
  vec2 c = vec2(uRes.x * 0.78, -0.55 * h);
  vec2 d = gl_FragCoord.xy - c;
  float r = length(d) / h;

  float track = (r - 0.5) / 1.6 * 11.0;
  float f = fract(track);
  float onRecord = step(0.0, track) * step(track, 11.0);
  float gap = smoothstep(0.0, 0.03, f) * smoothstep(1.0, 0.97, f);

  float groove = 0.5 + 0.5 * sin(length(d) * 1.5708);
  float cut = 0.7 + 0.3 * sin(floor(track) * 2.4 + f * 9.0);

  vec2 l = uLight - c;
  float along = max(dot(normalize(d), normalize(l)), 0.0);
  float reach = exp(-pow((r - length(l) / h) * 1.1, 2.0));
  float light = (pow(along, 220.0) * 0.55 + pow(along, 14.0) * 0.07) * (0.4 + 0.6 * groove) * cut * (0.3 + 0.7 * reach);

  vec3 color = vec3(0.047, 0.043, 0.039)
    + vec3(0.91, 0.72, 0.45) * light * onRecord * mix(0.2, 1.0, gap)
    + vec3(0.94, 0.91, 0.87) * 0.014 * groove * onRecord * gap;
  gl_FragColor = vec4(color, 1.0);
}`;

export function GrooveCanvas() {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        // Mouse-driven desktops only. Touch, reduced motion and missing WebGL keep the still CSS grooves behind the canvas.
        if (!canvas || !matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
        if (!gl) return;

        const program = gl.createProgram();
        for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
            const shader = gl.createShader(type);
            if (!shader) return;
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            gl.attachShader(program, shader);
        }
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
        gl.useProgram(program);

        // One triangle that covers the whole canvas.
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const position = gl.getAttribLocation(program, "p");
        gl.enableVertexAttribArray(position);
        gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
        const uRes = gl.getUniformLocation(program, "uRes");
        const uLight = gl.getUniformLocation(program, "uLight");

        let frame = 0;
        let pointed = false;
        const light = { x: 0, y: 0 };
        const target = { x: 0, y: 0 };

        const resize = () => {
            const dpr = Math.min(devicePixelRatio, 1.5);
            canvas.width = Math.round(canvas.clientWidth * dpr);
            canvas.height = Math.round(canvas.clientHeight * dpr);
            gl.viewport(0, 0, canvas.width, canvas.height);
        };
        const onPointerMove = (event: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            const scale = canvas.width / rect.width;
            target.x = (event.clientX - rect.left) * scale;
            target.y = canvas.height - (event.clientY - rect.top) * scale;
            pointed = true;
        };
        const draw = (now: number) => {
            frame = requestAnimationFrame(draw);
            if (!pointed) {
                // Until the pointer arrives, the lamp sways slowly on its own.
                target.x = canvas.width * (0.84 + 0.1 * Math.sin(now * 0.00012));
                target.y = canvas.height * (0.62 + 0.12 * Math.cos(now * 0.00016));
            }
            light.x += (target.x - light.x) * 0.06;
            light.y += (target.y - light.y) * 0.06;
            gl.uniform2f(uRes, canvas.width, canvas.height);
            gl.uniform2f(uLight, light.x, light.y);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
        };

        resize();
        light.x = canvas.width * 0.84;
        light.y = canvas.height * 0.74;
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(canvas);
        // Only draw while the hero is on screen.
        const visibility = new IntersectionObserver(([entry]) => {
            cancelAnimationFrame(frame);
            if (entry.isIntersecting) frame = requestAnimationFrame(draw);
        });
        visibility.observe(canvas);
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        canvas.dataset.live = "";

        return () => {
            cancelAnimationFrame(frame);
            resizeObserver.disconnect();
            visibility.disconnect();
            window.removeEventListener("pointermove", onPointerMove);
        };
    }, []);

    return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full opacity-0 transition-opacity duration-1000 data-[live]:opacity-100" />;
}
