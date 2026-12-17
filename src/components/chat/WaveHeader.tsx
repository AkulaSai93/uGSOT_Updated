"use client";

import { useEffect, useRef } from "react";

/**
 * The chat panel's moving header, after the watercolour scene at the head of
 * the Figma welcome card: bands of colour that roll like slow waves, deep
 * blue and violet below the light sky, with brand red, orange and pink
 * washing through them, and a ragged, painted edge where it fades into the
 * panel.
 *
 * One fragment shader on a plain WebGL canvas (no three.js for this). It
 * only draws while `playing` and the tab is visible; under reduced motion
 * it paints a single still frame. If WebGL is missing, the CSS gradient on
 * the wrapper shows instead.
 */

const VERT = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / u_res;          // 0 at the bottom, 1 at the top
  vec2 p = vec2(uv.x * u_res.x / u_res.y, uv.y);
  float t = u_time * 0.16;

  // a slow domain warp gives the paint its drift
  vec2 q = vec2(fbm(p * 1.5 + vec2(t, 0.0)), fbm(p * 1.5 + vec2(5.2, -t)));

  // the waves: bands across the header that roll sideways and swell
  float w = p.y * 5.5
          + 1.6 * fbm(p * 2.0 + 2.2 * q + vec2(t * 1.6, 0.0))
          + 0.45 * sin(p.x * 2.6 + u_time * 1.1);
  float band = 0.5 + 0.5 * sin(w * 1.7 - u_time * 1.4);
  float f = fbm(p * 2.4 + 3.0 * q + vec2(0.0, t));

  vec3 deep   = vec3(0.12, 0.16, 0.55);
  vec3 blue   = vec3(0.27, 0.45, 0.96);
  vec3 violet = vec3(0.49, 0.36, 1.00);
  vec3 red    = vec3(0.91, 0.00, 0.04);
  vec3 orange = vec3(1.00, 0.52, 0.28);
  vec3 pink   = vec3(1.00, 0.46, 0.70);
  vec3 sky    = vec3(1.00, 0.88, 0.84);

  vec3 col = mix(deep, blue, band);
  col = mix(col, violet, smoothstep(0.35, 0.85, q.y) * 0.45);
  col = mix(col, orange, smoothstep(0.52, 0.78, f) * 0.85);
  col = mix(col, red, smoothstep(0.62, 0.86, f * 0.6 + band * 0.45) * 0.75);
  col = mix(col, pink, smoothstep(0.45, 0.9, q.x) * 0.3);
  // a thin light sky along the very top, like the card's horizon; kept
  // above the white logo so the logo always sits on deep colour
  col = mix(col, sky, 0.85 * smoothstep(0.86, 1.04, uv.y + 0.05 * fbm(p * 3.0 + t)));
  // a little deeper where the logo rides
  col *= 1.0 - 0.18 * exp(-pow((uv.y - 0.64) * 4.0, 2.0)) * exp(-pow((uv.x - 0.5) * 2.4, 2.0));

  // paper grain
  col += (hash(floor(gl_FragCoord.xy)) - 0.5) * 0.035;

  // the painted lower edge, wandering as the waves move
  float edge = 0.2 + 0.14 * fbm(vec2(p.x * 3.5, t * 2.0)) + 0.04 * sin(p.x * 8.0 + u_time * 0.6);
  float alpha = smoothstep(edge - 0.08, edge + 0.12, uv.y);
  alpha *= 0.85 + 0.15 * noise(gl_FragCoord.xy * 0.35);

  gl_FragColor = vec4(col * alpha, alpha);   // premultiplied
}
`;

export function WaveHeader({ playing, className = "" }: { playing: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: true, antialias: false });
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

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uTime = gl.getUniformLocation(prog, "u_time");

    canvas.dataset.ready = "1";

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };

    const draw = (t: number) => {
      resize();
      gl.uniform1f(uTime, t);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now() - 12000; // start mid-flow, not at a blank first frame
    let raf = 0;
    const loop = () => {
      draw((performance.now() - start) / 1000);
      raf = requestAnimationFrame(loop);
    };

    if (still || !playing) draw(12);
    else raf = requestAnimationFrame(loop);

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && playing && !still) raf = requestAnimationFrame(loop);
    };
    document.addEventListener("visibilitychange", onVis);
    const ro = new ResizeObserver(() => draw((performance.now() - start) / 1000));
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVis);
      ro.disconnect();
      gl.deleteProgram(prog);
      gl.deleteBuffer(buf);
    };
  }, [playing]);

  return (
    <div
      aria-hidden
      className={`pointer-events-none overflow-hidden bg-[linear-gradient(180deg,#ffe0d6_0%,#7c8cf0_45%,#2a3a9a_70%,transparent_100%)] has-[canvas[data-ready]]:bg-none ${className}`}
    >
      <canvas ref={ref} className="block size-full" />
    </div>
  );
}
