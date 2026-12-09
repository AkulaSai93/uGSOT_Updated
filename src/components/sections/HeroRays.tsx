"use client";

import { useEffect, useRef } from "react";

/**
 * Soft light rays sweeping across the stage from just off its top-left
 * corner, slowly drifting (a small WebGL shader).
 *
 * Two light sources sit a little above the stage, near its left edge. Each
 * casts shafts by angle (two waves drifting against each other), measured
 * against a sideways reference direction, so the shafts fan across the whole
 * width. The light never drops fully to dark between shafts (`reach` sets
 * that floor, which reads as an even haze), weakens with distance from the
 * source, and fades steadily down the stage until it is gone at about 70% of
 * its height, melting into the dark ground with no edge.
 *
 * Drawn at half resolution (the light is soft, so nothing is lost), paused
 * offscreen, and drawn once and held still under reduced motion. Without
 * WebGL it draws nothing.
 */

const VERT = /* glsl */ `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = /* glsl */ `
// full precision where the GPU has it (most phones do)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2  uRes;       // the stage, in CSS pixels
uniform float uScale;     // canvas pixels per CSS pixel
uniform float uTime;
uniform vec3  uColor;
uniform float uFloor;     // the least light anywhere in reach (0-0.5)
uniform float uLift;      // extra light lower down (0-0.5)
uniform float uFreq;      // shaft frequency and pace
uniform vec2  uSrc1;      // the two sources, CSS pixels, y down
uniform vec2  uSrc2;

float shafts(vec2 src, vec2 ref, vec2 p, float a, float b, float pace) {
  vec2 v = p - src;
  float c = dot(normalize(v), ref);
  float diag = length(uRes);
  float waves = (0.45 + 0.15 * sin(c * a + uTime * pace))
              + (0.30 + 0.20 * cos(-c * b + uTime * pace));
  return clamp(waves, uFloor, 1.0)
       * clamp((diag - length(v)) / diag, uFloor, 1.0);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, (uRes.y * uScale) - gl_FragCoord.y) / uScale;
  float f = uFreq;
  float s1 = shafts(uSrc1, normalize(vec2(1.0, -0.116)), p,
                    36.2214 * f, 21.11349 * f, 1.5 * f);
  float s2 = shafts(uSrc2, normalize(vec2(1.0, 0.241)), p,
                    22.3991 * f, 18.0234 * f, 1.1 * f);

  // fading steadily down the stage, gone at (0.5 + floor + lift) of it
  float fall = clamp(uFloor - p.y / uRes.y + 0.5 + uLift, 0.0, 1.0);

  float a1 = s1 * fall;
  float a2 = s2 * fall;
  float alpha = a1 + a2 * (1.0 - a1);
  gl_FragColor = vec4(uColor * alpha, alpha);   // premultiplied
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/** 0-100 → lo-hi */
const range = (v: number, lo: number, hi: number) => lo + (v / 100) * (hi - lo);

export function HeroRays({
  color = "#b41c26",
  position = 0,
  rays = 44,
  reach = 40,
  intensity = 0,
  speed = 1,
  className = "",
}: {
  /** the light's colour (hex) */
  color?: string;
  /** the sources' place along the top edge, 0 (left) to 100 (right) */
  position?: number;
  /** 0-100: more, narrower shafts that drift faster */
  rays?: number;
  /** 0-100: the haze between shafts, and how far down the light lasts */
  reach?: number;
  /** 0-100: extra light lower down */
  intensity?: number;
  /** how fast it drifts, 1 = the default pace */
  speed?: number;
  className?: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const gl = c.getContext("webgl", {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false,
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    // one triangle covering the screen
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes");
    const uScale = u("uScale");
    const uTime = u("uTime");
    const uSrc1 = u("uSrc1");
    const uSrc2 = u("uSrc2");
    gl.uniform3fv(u("uColor"), hexToRgb(color));
    gl.uniform1f(u("uFloor"), range(reach, 0, 0.5));
    gl.uniform1f(u("uLift"), range(intensity, 0, 0.5));
    gl.uniform1f(u("uFreq"), range(rays, 0, 0.3) * 10);

    // under screen resolution: the light is soft, so nothing is lost
    const size = () => {
      const w = c.clientWidth;
      const h = c.clientHeight;
      // half on desktop, a third on phones (fewer pixels for a phone's GPU
      // to shade every frame)
      const scale =
        (w < 768 ? 0.34 : 0.5) * Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.max(1, Math.round(w * scale));
      c.height = Math.max(1, Math.round(h * scale));
      gl.viewport(0, 0, c.width, c.height);
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uScale, c.width / Math.max(1, w));
      // the sources: just above the stage, the second a touch further right
      // and higher
      gl.uniform2f(uSrc1, (position / 100) * w, -0.4 * h);
      gl.uniform2f(uSrc2, (position / 100 + 0.02) * w, -0.5 * h);
    };
    size();

    const draw = (t: number) => {
      gl.uniform1f(uTime, t);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    // start at a random moment, so the shafts don't always open the same way
    const start = 20 + Math.random() * 200;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(start);
      const ro = new ResizeObserver(() => {
        size();
        draw(start);
      });
      ro.observe(c);
      return () => ro.disconnect();
    }

    let raf = 0;
    let running = false;
    let t = start;
    let last = 0;
    const tick = (now: number) => {
      if (last) t += ((now - last) / 1000) * speed;
      last = now;
      // wrapped so the number stays small enough for the GPU's precision
      if (t > 600) t -= 400;
      draw(t);
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        last = 0;
        raf = requestAnimationFrame(tick);
      } else if (!e.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(c);
    const ro = new ResizeObserver(size);
    ro.observe(c);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [color, position, rays, reach, intensity, speed]);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className={`pointer-events-none absolute inset-0 block h-full w-full ${className}`}
    />
  );
}
