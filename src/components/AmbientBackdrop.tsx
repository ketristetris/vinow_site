import { useEffect, useRef } from 'react';
import './AmbientBackdrop.css';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

/**
 * Full-bleed WebGL Ambient Silk & Filament Shader for the Contacts section.
 * Restores a crisp tonal separation between Map and Contacts on both themes,
 * while applying Interleaved Gradient Noise triangular dithering so the dark
 * nebula gradients remain 100% smooth with zero 8-bit banding.
 */
const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_theme;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float ign(vec2 p) {
    return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    float t = u_time * 0.14;
    vec2 m = (u_mouse - 0.5) * 0.14;

    // 1. Distinct tonal ground for Contacts section (clean architectural break from Map)
    vec3 espressoBase = vec3(0.114, 0.095, 0.084); // slightly lifted warm espresso
    vec3 iceBase      = vec3(0.055, 0.092, 0.112); // slightly lifted mineral ice blue
    vec3 col = mix(espressoBase, iceBase, u_theme);

    // 2. Soft moving jewel nebula auras (provides luminous depth behind liquid glass)
    vec2 auraPos1 = vec2(-0.30 * aspect + sin(t * 0.7) * 0.14, 0.18 + cos(t * 0.5) * 0.1) + m * 0.35;
    vec2 auraPos2 = vec2(0.35 * aspect + cos(t * 0.6) * 0.12, -0.18 + sin(t * 0.55) * 0.09) - m * 0.25;

    float aura1 = exp(-dot(p - auraPos1, p - auraPos1) * 1.45);
    float aura2 = exp(-dot(p - auraPos2, p - auraPos2) * 1.95);

    vec3 auraCol1 = mix(vec3(0.24, 0.21, 0.17), vec3(0.11, 0.24, 0.30), u_theme);
    vec3 auraCol2 = mix(vec3(0.32, 0.36, 0.38), vec3(0.34, 0.49, 0.56), u_theme);

    col += auraCol1 * aura1 * 0.34;
    col += auraCol2 * aura2 * 0.16;

    float silk = noise(p * 3.0 + vec2(t * 0.25, -t * 0.18));
    vec3 silkTint = mix(vec3(0.016, 0.013, 0.011), vec3(0.014, 0.024, 0.029), u_theme);
    col += silkTint * (silk - 0.5);

    // 3. Two animated procedural luxury silk filaments
    float y1 = -0.30 + 0.14 * sin(p.x * 1.45 + t * 0.85) + 0.05 * cos(p.x * 2.8 - t * 0.55) + m.y * 0.3;
    float d1 = abs(p.y - y1);
    float core1 = exp(-d1 * 470.0);
    float halo1 = exp(-d1 * 48.0) * 0.11;

    float y2 = 0.28 + 0.13 * cos(p.x * 1.2 - t * 0.72 + 0.9) + 0.04 * sin(p.x * 3.0 + t * 0.5) - m.y * 0.24;
    float d2 = abs(p.y - y2);
    float core2 = exp(-d2 * 530.0) * 0.70;
    float halo2 = exp(-d2 * 58.0) * 0.09;

    float specWave1 = 0.5 + 0.5 * sin(p.x * 3.4 - u_time * 0.5 + m.x * 4.5);
    float specWave2 = 0.5 + 0.5 * cos(p.x * 2.9 + u_time * 0.38 - m.x * 3.8);
    float glint1 = pow(specWave1, 5.5);
    float glint2 = pow(specWave2, 6.0);

    vec3 filLow  = mix(vec3(0.52, 0.47, 0.37), vec3(0.44, 0.60, 0.68), u_theme);
    vec3 filMid  = mix(vec3(0.78, 0.74, 0.64), vec3(0.78, 0.88, 0.92), u_theme);
    vec3 filSpec = mix(vec3(0.96, 0.93, 0.91), vec3(0.94, 0.98, 1.00), u_theme);

    vec3 tone1 = mix(filLow, filMid, specWave1) + filSpec * glint1 * 0.65;
    vec3 tone2 = mix(filLow, filMid, specWave2) + filSpec * glint2 * 0.55;

    float edgeMask = smoothstep(0.95 * aspect, 0.12 * aspect, abs(p.x));

    col += tone1 * (core1 * 0.66 + halo1 * (0.45 + 0.55 * specWave1)) * (0.45 + 0.55 * edgeMask);
    col += tone2 * (core2 * 0.54 + halo2 * (0.40 + 0.60 * specWave2)) * (0.35 + 0.65 * edgeMask);

    // Gentle edge darkening without harsh rings
    float vig = smoothstep(1.55, 0.25, length(p * vec2(0.72, 0.92)));
    col *= mix(0.78, 1.0, vig);

    // Triangular PDF dither (+/- 1 LSB) to eliminate 8-bit dark gradient banding
    float n1 = ign(gl_FragCoord.xy);
    float n2 = ign(gl_FragCoord.xy + vec2(47.0, 17.0));
    col = clamp(col + (n1 + n2 - 1.0) / 255.0, 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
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

export function AmbientBackdrop() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const themeLoc = gl.getUniformLocation(program, 'u_theme');

    gl.useProgram(program);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = Math.max(1, Math.floor(wrap.clientWidth * dpr));
      height = Math.max(1, Math.floor(wrap.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const getThemeValue = () =>
      document.documentElement.getAttribute('data-theme') === 'midnight-ice' ? 1.0 : 0.0;

    let themeValue = getThemeValue();
    const mo = new MutationObserver(() => {
      themeValue = getThemeValue();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const targetMouse = { x: 0.5, y: 0.5 };
    const currentMouse = { x: 0.5, y: 0.5 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        targetMouse.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
        targetMouse.y = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
      }
    };

    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(wrap);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const renderFrame = (now: number) => {
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.035;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.035;

      const elapsed = prefersReduced ? 4.2 : (now - start) / 1000;
      gl.uniform2f(resLoc, width, height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(mouseLoc, currentMouse.x, currentMouse.y);
      gl.uniform1f(themeLoc, themeValue);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      mo.disconnect();
      ro?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div ref={wrapRef} className="ambient-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} className="ambient-backdrop__canvas" />
    </div>
  );
}
