"use client";

import { useEffect, useRef } from "react";

/**
 * Soft volumetric light rays fanning down from just above the top centre
 * of the hero, shimmering and drifting slowly (a small WebGL shader).
 *
 * The rays are bands of light by angle: two layers of smooth noise around
 * the source, each drifting at its own pace, so shafts brighten, fade and
 * slide sideways. They fall off with distance and are confined to a cone,
 * all in one soft colour: a haze the shafts only gently lift, with no
 * white core and no dark gaps between them.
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
precision mediump float;
uniform vec2  uRes;
uniform float uTime;
uniform vec3  uColor;
uniform float uSpread;   // the cone's half-angle, radians
uniform float uStrength;

float hash(float n) { return fract(sin(n) * 43758.5453); }
float noise(float x) {
  float i = floor(x);
  float f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(hash(i), hash(i + 1.0), f);
}

void main() {
  // pixel position with y pointing down, in units of the stage's height
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uRes.y;
  vec2 src = vec2(0.5 * uRes.x / uRes.y, -0.12);
  vec2 d = p - src;
  float dist = length(d);
  float ang = atan(d.x, d.y);          // 0 = straight down

  // the rays: two layers of noise around the source, drifting apart
  float a = noise(ang * 6.0 + uTime * 0.12);
  float b = noise(ang * 13.0 - uTime * 0.17 + 7.3);
  float c = noise(ang * 2.5 + uTime * 0.05 + 2.1);
  // mostly a continuous haze; the shafts only lift it gently, so there
  // are no dark gaps between them
  float rays = 0.55 + (a - 0.5) * 0.5 + (b - 0.5) * 0.25 + (c - 0.5) * 0.3;

  // only inside the cone, softest at its edges
  float cone = 1.0 - smoothstep(uSpread * 0.2, uSpread, abs(ang));
  // falling off with distance, and a little dimmer right at the source
  float fall = exp(-dist * 0.8);
  // a gentle breathing of the whole light
  float breathe = 0.88 + 0.12 * sin(uTime * 0.45);

  float I = rays * cone * fall * breathe * uStrength;
  // one colour throughout, only a touch lighter near the source
  vec3 col = mix(uColor, uColor * 1.35 + 0.06, clamp(I * 0.8, 0.0, 0.6));
  float alpha = clamp(I, 0.0, 1.0);
  gl_FragColor = vec4(col * alpha, alpha);   // premultiplied
}
`;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function HeroRays({
  color = "#c81e2c",
  spread = 1.6,
  strength = 0.95,
  className = "",
}: {
  /** the rays' tint away from the source (hex) */
  color?: string;
  /** the cone's half-angle, in radians */
  spread?: number;
  /** overall brightness */
  strength?: number;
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

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    gl.uniform3fv(gl.getUniformLocation(prog, "uColor"), hexToRgb(color));
    gl.uniform1f(gl.getUniformLocation(prog, "uSpread"), spread);
    gl.uniform1f(gl.getUniformLocation(prog, "uStrength"), strength);

    // half resolution: the light is soft, so nothing is lost
    const size = () => {
      const scale = 0.5 * Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.max(1, Math.round(c.clientWidth * scale));
      c.height = Math.max(1, Math.round(c.clientHeight * scale));
      gl.viewport(0, 0, c.width, c.height);
      gl.uniform2f(uRes, c.width, c.height);
    };
    size();

    const draw = (t: number) => {
      gl.uniform1f(uTime, t);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(12);
      const ro = new ResizeObserver(() => {
        size();
        draw(12);
      });
      ro.observe(c);
      return () => ro.disconnect();
    }

    let raf = 0;
    let running = false;
    const t0 = performance.now();
    const tick = (now: number) => {
      draw((now - t0) / 1000);
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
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
  }, [color, spread, strength]);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className={`pointer-events-none absolute inset-0 block h-full w-full ${className}`}
    />
  );
}
