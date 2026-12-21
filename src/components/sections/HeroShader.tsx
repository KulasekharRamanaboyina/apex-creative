'use client';

import { useEffect, useRef } from 'react';

/*
 * Hero shader background (after klyv-ui's "Shader Canvas").
 *
 * A WebGL fragment shader paints slow, soft blobs of APEX yellow over the page
 * colour, with one blob drawn toward the pointer. Colours follow the site theme.
 * Rendered at low resolution (it is all soft gradients, so upscaling is free),
 * paused off-screen and in hidden tabs, static for reduced motion. If WebGL is
 * unavailable nothing is drawn and the CSS glow underneath shows instead.
 */

const VERT = `
attribute vec2 a_pos;
void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform vec3 u_bg;
uniform vec3 u_accent;
uniform vec3 u_accent2;
uniform float u_strength;

// 2D simplex noise (Ashima Arts / Stefan Gustavson, MIT)
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  // Scale by the shorter side so blobs keep the same size on portrait screens.
  float unit = min(u_res.x, u_res.y);
  vec2 p = gl_FragCoord.xy / unit;
  float t = u_time * 0.045;

  // Domain-warped noise: large, slowly morphing blobs.
  vec2 q = vec2(snoise(p * 0.55 + vec2(t, -t * 0.7)), snoise(p * 0.55 + vec2(-t * 0.8, t) + 3.7));
  float n = snoise(p * 0.42 + q * 0.75 + vec2(t * 0.5, -t * 0.35));
  float blobs = smoothstep(0.42, 1.0, n * 0.5 + 0.5);

  // Soft glow drawn toward the pointer.
  vec2 m = u_mouse * u_res / unit;
  float d = distance(p, m);
  float glow = exp(-d * d * 3.5);

  float a = clamp(blobs * 0.9 + glow * 0.55, 0.0, 1.0);
  vec3 col = mix(u_bg, u_accent, a * u_strength);
  // Warmer core where the field is densest.
  col = mix(col, u_accent2, smoothstep(0.7, 1.0, a) * 0.3 * u_strength);
  // Dither to avoid banding in the smooth gradients.
  col += (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}
`;

const hexToRgb = (hex: string): [number, number, number] => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];
};

const THEMES = {
  light: { bg: hexToRgb('#f5f3ef'), accent: hexToRgb('#ffc900'), accent2: hexToRgb('#ff9f1c'), strength: 0.42 },
  dark: { bg: hexToRgb('#080908'), accent: hexToRgb('#ffc900'), accent2: hexToRgb('#ff8a00'), strength: 0.26 },
} as const;

const RENDER_SCALE = 0.4; // fraction of CSS pixels actually shaded

export const HeroShader: React.FC<{ className?: string }> = ({ className }) => {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    // A fresh canvas per mount: cleanup loses its context, and a canvas hands
    // back the same (lost) context forever after (e.g. React dev double-mount).
    const canvas = document.createElement('canvas');
    Object.assign(canvas.style, { width: '100%', height: '100%', display: 'block', opacity: '0', transition: 'opacity 0.8s ease' });
    host.appendChild(canvas);
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false });
    if (!gl) {
      canvas.remove();
      return;
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      canvas.remove();
      return;
    }
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      canvas.remove();
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(prog, name);
    const uRes = u('u_res'), uTime = u('u_time'), uMouse = u('u_mouse');
    const uBg = u('u_bg'), uAccent = u('u_accent'), uAccent2 = u('u_accent2'), uStrength = u('u_strength');

    const applyTheme = () => {
      const th = THEMES[document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'];
      gl.uniform3fv(uBg, th.bg);
      gl.uniform3fv(uAccent, th.accent);
      gl.uniform3fv(uAccent2, th.accent2);
      // Phones show far more of the field per blob; tone it down a touch.
      gl.uniform1f(uStrength, th.strength * (window.innerWidth < 768 ? 0.8 : 1));
    };
    applyTheme();

    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * RENDER_SCALE));
      const h = Math.max(1, Math.round(canvas.clientHeight * RENDER_SCALE));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };
    resize();

    // Pointer, in canvas UV (0..1, y up), eased toward the target.
    // No hover on phones: rest the glow behind the globe instead.
    const mouse = window.innerWidth < 768 ? { x: 0.5, y: 0.45 } : { x: 0.68, y: 0.55 };
    const target = { ...mouse };
    const onPointer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) return;
      target.x = (e.clientX - r.left) / r.width;
      target.y = 1 - (e.clientY - r.top) / r.height;
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let raf = 0;
    let visible = true;
    let shown = false;

    const draw = (time: number) => {
      mouse.x += (target.x - mouse.x) * 0.04;
      mouse.y += (target.y - mouse.y) * 0.04;
      gl.uniform1f(uTime, time);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!shown) {
        shown = true;
        canvas.style.opacity = '1';
      }
    };

    const loop = () => {
      raf = 0;
      if (!visible || document.hidden) return;
      draw((performance.now() - start) / 1000);
      raf = requestAnimationFrame(loop);
    };
    const play = () => {
      if (reduceMotion) return draw(8);
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reduceMotion) draw(8);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
    });
    io.observe(canvas);
    const onVisibility = () => {
      if (!document.hidden) play();
    };
    document.addEventListener('visibilitychange', onVisibility);
    const themeObserver = new MutationObserver(() => {
      applyTheme();
      if (reduceMotion) draw(8);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    if (!reduceMotion) window.addEventListener('pointermove', onPointer, { passive: true });

    play();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointer);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      canvas.remove();
    };
  }, []);

  return <div ref={hostRef} aria-hidden="true" className={className} />;
};
