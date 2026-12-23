import { useEffect, useRef } from 'react';
import './AmbientBackdrop.css';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

/**
 * Scoped GLSL Deep Emerald-Obsidian & Filigree 18k Gold Shader
 * rendered exclusively inside the Contacts section at the bottom of the site.
 */
const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;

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

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    float t = u_time * 0.14;
    vec2 m = (u_mouse - 0.5) * 0.14;

    // 1. Deep velvet emerald-obsidian base (#080b0c)
    vec3 col = vec3(0.031, 0.043, 0.047);

    // 2. Subtle dark emerald-Tiffany jewel nebula
    vec2 tiffPos1 = vec2(-0.30 * aspect + sin(t * 0.7) * 0.14, 0.15 + cos(t * 0.5) * 0.1) + m * 0.35;
    vec2 tiffPos2 = vec2(0.35 * aspect + cos(t * 0.6) * 0.12, -0.20 + sin(t * 0.55) * 0.09) - m * 0.25;

    float tiffAura1 = exp(-dot(p - tiffPos1, p - tiffPos1) * 1.85);
    float tiffAura2 = exp(-dot(p - tiffPos2, p - tiffPos2) * 2.4);

    vec3 deepTiffany = vec3(0.06, 0.24, 0.245);
    vec3 softTiffany = vec3(0.22, 0.52, 0.50);
    col += deepTiffany * tiffAura1 * 0.42;
    col += softTiffany * tiffAura2 * 0.10;

    float silk = noise(p * 3.2 + vec2(t * 0.25, -t * 0.18));
    col += vec3(0.012, 0.022, 0.023) * (silk - 0.5);

    // 3. Two whisper-thin procedural 18k champagne-gold shader filaments
    float y1 = -0.30 + 0.14 * sin(p.x * 1.45 + t * 0.85) + 0.05 * cos(p.x * 2.8 - t * 0.55) + m.y * 0.3;
    float d1 = abs(p.y - y1);
    float core1 = exp(-d1 * 480.0);
    float halo1 = exp(-d1 * 50.0) * 0.105;

    float y2 = 0.28 + 0.13 * cos(p.x * 1.2 - t * 0.72 + 0.9) + 0.04 * sin(p.x * 3.0 + t * 0.5) - m.y * 0.24;
    float d2 = abs(p.y - y2);
    float core2 = exp(-d2 * 540.0) * 0.68;
    float halo2 = exp(-d2 * 60.0) * 0.085;

    float specWave1 = 0.5 + 0.5 * sin(p.x * 3.4 - u_time * 0.5 + m.x * 4.5);
    float specWave2 = 0.5 + 0.5 * cos(p.x * 2.9 + u_time * 0.38 - m.x * 3.8);
    float glint1 = pow(specWave1, 5.5);
    float glint2 = pow(specWave2, 6.0);

    vec3 antiqueGold = vec3(0.56, 0.43, 0.22);
    vec3 champagneGold = vec3(0.87, 0.74, 0.49);
    vec3 specularGold = vec3(1.0, 0.95, 0.82);

    vec3 goldTone1 = mix(antiqueGold, champagneGold, specWave1) + specularGold * glint1 * 0.7;
    vec3 goldTone2 = mix(antiqueGold, champagneGold, specWave2) + specularGold * glint2 * 0.6;

    float edgeMask = smoothstep(0.95 * aspect, 0.12 * aspect, abs(p.x));

    col += goldTone1 * (core1 * 0.66 + halo1 * (0.45 + 0.55 * specWave1)) * (0.45 + 0.55 * edgeMask);
    col += goldTone2 * (core2 * 0.54 + halo2 * (0.4 + 0.6 * specWave2)) * (0.35 + 0.65 * edgeMask);

    float vig = smoothstep(1.38, 0.22, length(p * vec2(0.8, 1.05)));
    col *= mix(0.7, 1.0, vig);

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
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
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
