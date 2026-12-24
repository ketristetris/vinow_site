import { useEffect, useRef } from 'react';
import './AmbientBackdrop.css';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

/**
 * Transparent WebGL Silk Filament Overlay for the Contacts section.
 * Draws ONLY the luminous animated silk ribbons (premultiplied alpha) directly
 * over the unified dithered lower-stage backdrop so there is zero rectangular seam
 * and zero background banding.
 */
const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_theme;

  float ign(vec2 p) {
    return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    float t = u_time * 0.14;
    vec2 m = (u_mouse - 0.5) * 0.14;

    // Two animated procedural luxury silk filaments
    float y1 = -0.30 + 0.14 * sin(p.x * 1.45 + t * 0.85) + 0.05 * cos(p.x * 2.8 - t * 0.55) + m.y * 0.3;
    float d1 = abs(p.y - y1);
    float core1 = exp(-d1 * 460.0);
    float halo1 = exp(-d1 * 48.0) * 0.11;

    float y2 = 0.28 + 0.13 * cos(p.x * 1.2 - t * 0.72 + 0.9) + 0.04 * sin(p.x * 3.0 + t * 0.5) - m.y * 0.24;
    float d2 = abs(p.y - y2);
    float core2 = exp(-d2 * 520.0) * 0.70;
    float halo2 = exp(-d2 * 56.0) * 0.09;

    float specWave1 = 0.5 + 0.5 * sin(p.x * 3.4 - u_time * 0.5 + m.x * 4.5);
    float specWave2 = 0.5 + 0.5 * cos(p.x * 2.9 + u_time * 0.38 - m.x * 3.8);
    float glint1 = pow(specWave1, 5.5);
    float glint2 = pow(specWave2, 6.0);

    // Espresso theme filaments: PANTONE 5845 CP (#969074) -> PANTONE P 8-9 C (#F3EDE8)
    // Midnight Ice theme filaments: Soft mineral blue -> PANTONE 552 CP (#D6E4E9) pearl highlight
    vec3 filLow  = mix(vec3(0.54, 0.49, 0.39), vec3(0.42, 0.58, 0.66), u_theme);
    vec3 filMid  = mix(vec3(0.80, 0.76, 0.66), vec3(0.76, 0.86, 0.90), u_theme);
    vec3 filSpec = mix(vec3(0.97, 0.94, 0.92), vec3(0.94, 0.98, 1.00), u_theme);

    vec3 tone1 = clamp(mix(filLow, filMid, specWave1) + filSpec * glint1 * 0.62, 0.0, 1.0);
    vec3 tone2 = clamp(mix(filLow, filMid, specWave2) + filSpec * glint2 * 0.54, 0.0, 1.0);

    float hMask = smoothstep(0.98 * aspect, 0.12 * aspect, abs(p.x));
    float vMask = smoothstep(0.0, 0.16, uv.y) * smoothstep(1.0, 0.84, uv.y);

    float w1 = (core1 * 0.72 + halo1 * (0.45 + 0.55 * specWave1)) * (0.42 + 0.58 * hMask) * vMask;
    float w2 = (core2 * 0.58 + halo2 * (0.40 + 0.60 * specWave2)) * (0.34 + 0.66 * hMask) * vMask;

    float alpha = clamp(w1 + w2, 0.0, 1.0);
    vec3 premulColor = clamp(tone1 * w1 + tone2 * w2, 0.0, alpha);

    // Subtle dither on the soft filament glow halo to prevent faint banding
    float d = (ign(gl_FragCoord.xy) - 0.5) / 255.0;
    premulColor = clamp(premulColor + d * step(0.004, alpha), 0.0, alpha);

    gl_FragColor = vec4(premulColor, alpha);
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
      alpha: true,
      premultipliedAlpha: true,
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
    gl.clearColor(0, 0, 0, 0);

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
      gl.clear(gl.COLOR_BUFFER_BIT);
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
