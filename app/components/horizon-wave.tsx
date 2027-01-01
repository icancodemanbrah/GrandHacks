"use client";
import { useEffect, useRef } from "react";

// Silky simplex-noise ribbon shader calibrated to the Overnight Horizon sky palette
// (cobalt #2563eb -> sky #38bdf8 -> dawn lavender #d4c4f1 -> luminous white #ffffff).
// Renders at high smoothness with subtle 1-bit dithering to eliminate banding, pauses
// automatically when offscreen, and renders a crisp static frame under reduced motion.

const SIMPLEX_NOISE = `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

const FRAGMENT_SHADER = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 v_color;
void main() {
  float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
  gl_FragColor = vec4(v_color + dither / 255.0, 1.0);
}
`;

function vertexShader(count: number) {
  return `
precision highp float;
attribute vec2 a_position;
uniform vec2 u_size, u_noiseFrequency, u_deformFrequency;
uniform float u_time, u_incline, u_deformAmplitude, u_deformSpeed, u_deformFlow, u_deformSeed;
uniform vec3 u_colors[${count}];
varying vec3 v_color;
${SIMPLEX_NOISE}
void main() {
  vec2 noiseCoord = u_size * a_position * u_noiseFrequency;
  float noise = snoise(vec3(
    noiseCoord.x * u_deformFrequency.x + u_time * u_deformFlow,
    noiseCoord.y * u_deformFrequency.y,
    u_time * u_deformSpeed + u_deformSeed
  )) * u_deformAmplitude;
  noise = max(0.0, noise * (1.0 - a_position.y * a_position.y));
  float incline = a_position.x * u_incline * u_size.x / u_size.y;
  gl_Position = vec4(a_position.x, 2.0 * a_position.y + incline + 2.0 * noise / u_size.y, 0.0, 1.0);
  v_color = u_colors[0];
  for (int i = 1; i < ${count}; i++) {
    float layer = float(i);
    vec2 frequency = vec2(2.0, 3.0) + layer / float(${count});
    float layerNoise = snoise(vec3(
      noiseCoord.x * frequency.x + u_time * (6.2 + 0.3 * layer),
      noiseCoord.y * frequency.y,
      u_time * (10.5 + 0.3 * layer) + 5.0 + 10.0 * layer
    ));
    float strength = smoothstep(0.1, 0.63 + 0.07 * layer, layerNoise * 0.5 + 0.5);
    v_color = mix(v_color, u_colors[i], pow(strength, 4.0));
  }
}
`;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const n = parseInt(clean, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createGrid(cols: number, rows: number) {
  const vertices = new Float32Array((cols + 1) * (rows + 1) * 2);
  const indices = new Uint16Array(cols * rows * 6);
  for (let y = 0; y <= rows; y++) {
    for (let x = 0; x <= cols; x++) {
      const i = y * (cols + 1) + x;
      vertices[i * 2] = (2 * x) / cols - 1;
      vertices[i * 2 + 1] = 1 - (2 * y) / rows;
      if (y < rows && x < cols) {
        const down = i + cols + 1;
        indices.set([i, down, i + 1, i + 1, down, down + 1], (y * cols + x) * 6);
      }
    }
  }
  return { vertices, indices };
}

export type WavePreset = "hero" | "footer";

const HERO_LIGHT = ["#38bdf8", "#ffffff", "#60a5fa", "#ffffff", "#d4c4f1", "#ffffff"];
const HERO_DARK = ["#071126", "#1d4ed8", "#0a1730", "#38bdf8", "#172554", "#d4c4f1"];
const FOOTER_COLORS = ["#1d4ed8", "#38bdf8", "#2563eb", "#93c5fd", "#7c3aed", "#38bdf8"];

export function HorizonWave({
  preset = "hero",
  className = "",
}: {
  preset?: WavePreset;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const colorCount = 6;
    const vs = compile(gl, gl.VERTEX_SHADER, vertexShader(colorCount));
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const { vertices, indices } = createGrid(72, 48);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

    gl.useProgram(program);
    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uSize = gl.getUniformLocation(program, "u_size");
    const uNoiseFreq = gl.getUniformLocation(program, "u_noiseFrequency");
    const uDeformFreq = gl.getUniformLocation(program, "u_deformFrequency");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uIncline = gl.getUniformLocation(program, "u_incline");
    const uDeformAmp = gl.getUniformLocation(program, "u_deformAmplitude");
    const uDeformSpeed = gl.getUniformLocation(program, "u_deformSpeed");
    const uDeformFlow = gl.getUniformLocation(program, "u_deformFlow");
    const uDeformSeed = gl.getUniformLocation(program, "u_deformSeed");
    const uColors = gl.getUniformLocation(program, "u_colors");

    const uploadColors = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      const palette = preset === "footer" ? FOOTER_COLORS : dark ? HERO_DARK : HERO_LIGHT;
      const flat = new Float32Array(palette.flatMap(hexToRgb));
      gl.useProgram(program);
      gl.uniform3fv(uColors, flat);
    };

    uploadColors();

    const freq = preset === "footer" ? [8e-4, 9e-4] : [1.4e-4, 8.5e-4];
    const amp = preset === "footer" ? 120 : 280;
    gl.uniform2f(uNoiseFreq, freq[0], freq[1]);
    gl.uniform2f(uDeformFreq, 1.4, 2.2);
    gl.uniform1f(uIncline, 0.34);
    gl.uniform1f(uDeformAmp, amp);
    gl.uniform1f(uDeformSpeed, 5.2);
    gl.uniform1f(uDeformFlow, 4.0);
    gl.uniform1f(uDeformSeed, 2.4);

    let width = 1;
    let height = 1;
    let visible = true;
    let raf = 0;
    let elapsed = 0.008;
    let last = performance.now();

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);
      gl.uniform2f(uSize, width, height);
    };

    const draw = (t: number) => {
      gl.useProgram(program);
      gl.uniform1f(uTime, t);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    };

    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      elapsed += dt * 0.0042;
      draw(elapsed);
      if (visible && !reduced.matches) {
        raf = requestAnimationFrame(loop);
      }
    };

    const start = () => {
      if (raf) return;
      if (reduced.matches) {
        draw(elapsed);
        return;
      }
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    resize();
    start();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced.matches) draw(elapsed);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0 },
    );
    io.observe(canvas);

    const mo = new MutationObserver(() => {
      uploadColors();
      draw(elapsed);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const onMotionChange = () => {
      if (reduced.matches) {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        draw(elapsed);
      } else {
        start();
      }
    };
    reduced.addEventListener("change", onMotionChange);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      reduced.removeEventListener("change", onMotionChange);
      gl.deleteBuffer(vbo);
      gl.deleteBuffer(ibo);
      gl.deleteProgram(program);
    };
  }, [preset]);

  const fallbackClass = preset === "footer" ? "horizon-wave-fallback-footer" : "horizon-wave-fallback-hero";

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${fallbackClass} ${className}`.trim()}
    />
  );
}
