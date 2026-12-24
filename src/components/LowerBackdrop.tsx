import { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

/**
 * Seamless, zero-banding 16-bit-dithered dark gradient backdrop shared across
 * the entire lower stage (Map + Contacts + Footer) so there are zero section seams
 * and zero 8-bit CSS gradient banding artifacts.
 */
const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_theme;

  // Interleaved Gradient Noise (Jorge Jimenez) for invisible triangular dithering
  float ign(vec2 p) {
    return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Base dark tones per theme (Espresso vs Midnight Ice)
    vec3 espressoDeep = vec3(0.080, 0.065, 0.057); // #14100e
    vec3 espressoWarm = vec3(0.118, 0.098, 0.084); // #1e1915
    vec3 espressoMist = vec3(0.100, 0.096, 0.088);

    vec3 iceDeep      = vec3(0.031, 0.051, 0.063); // #080d10
    vec3 iceLift      = vec3(0.075, 0.132, 0.160); // #132229 luminous mineral ice behind glass
    vec3 iceMist      = vec3(0.062, 0.110, 0.134);

    vec3 baseDeep = mix(espressoDeep, iceDeep, u_theme);
    vec3 baseLift = mix(espressoWarm, iceLift, u_theme);
    vec3 baseMist = mix(espressoMist, iceMist, u_theme);

    // Broad, calm, continuous tonal sweep (positioned so Midnight Ice glass card refracts soft light)
    float diagLift = exp(-dot(p - vec2(-0.22 * aspect, 0.12), p - vec2(-0.22 * aspect, 0.12)) * 0.78);
    float sideMist = exp(-dot(p - vec2(0.32 * aspect, -0.18), p - vec2(0.32 * aspect, -0.18)) * 0.85);

    vec3 col = baseDeep;
    col = mix(col, baseLift, diagLift * mix(0.68, 0.88, u_theme));
    col = mix(col, baseMist, sideMist * mix(0.34, 0.48, u_theme));

    // Triangular PDF dither (+/- 1 LSB in 8-bit) to completely eliminate dark gradient banding
    float n1 = ign(gl_FragCoord.xy);
    float n2 = ign(gl_FragCoord.xy + vec2(47.0, 17.0));
    float dither = (n1 + n2 - 1.0) / 255.0;
    col = clamp(col + dither, 0.0, 1.0);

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

export function LowerBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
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
    const themeLoc = gl.getUniformLocation(program, 'u_theme');

    gl.useProgram(program);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const getThemeValue = () =>
      document.documentElement.getAttribute('data-theme') === 'midnight-ice' ? 1.0 : 0.0;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(resLoc, w, h);
      gl.uniform1f(themeLoc, getThemeValue());
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    draw();

    const mo = new MutationObserver(draw);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(draw) : null;
    ro?.observe(canvas);
    window.addEventListener('resize', draw, { passive: true });

    return () => {
      mo.disconnect();
      ro?.disconnect();
      window.removeEventListener('resize', draw);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div className="lower-stage__bg" aria-hidden="true">
      <canvas ref={canvasRef} className="lower-stage__canvas" />
    </div>
  );
}
