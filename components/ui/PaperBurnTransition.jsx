"use client";

import { useEffect, useRef } from "react";

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  varying vec2 v_uv;
  uniform float u_progress;
  uniform vec2 u_res;
  uniform float u_seed;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.05 + vec2(13.7, 7.3);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = vec2(v_uv.x * aspect, v_uv.y);

    // Diagonal from bottom-right (x=aspect, y=0) to top-left (x=0, y=1)
    float diag = ((aspect - p.x) / aspect + p.y) * 0.5;
    float n = fbm(v_uv * vec2(7.0 * aspect, 7.0) + u_seed);
    float burnField = diag + (n - 0.5) * 0.24;

    float threshold = mix(-0.18, 1.25, u_progress);
    float dist = burnField - threshold;

    // Already burned away -> reveal new page underneath
    if (dist < -0.055) {
      discard;
    }

    // Solid navy cover before burn reaches this pixel
    vec3 navyCover = vec3(0.027, 0.059, 0.141); // #070F24
    vec3 deepBlue  = vec3(0.043, 0.102, 0.290); // #0B1A4A
    vec3 elecBlue  = vec3(0.145, 0.388, 0.922); // #2563EB
    vec3 cyanFire  = vec3(0.133, 0.827, 0.933); // #22D3EE
    vec3 hotCore   = vec3(0.941, 0.984, 1.000); // #F0FBFF
    vec3 charRim   = vec3(0.012, 0.024, 0.055);

    // Thin charred rim right ahead of fire
    float charBand = smoothstep(0.09, 0.04, dist) * (1.0 - smoothstep(0.04, 0.015, dist));
    vec3 col = mix(navyCover, charRim, charBand * 0.85);
    float alpha = 1.0;

    // Blue fire edge
    if (dist < 0.05) {
      float t = clamp((dist + 0.055) / 0.105, 0.0, 1.0);
      vec3 fire = mix(hotCore, cyanFire, smoothstep(0.18, 0.48, t));
      fire = mix(fire, elecBlue, smoothstep(0.45, 0.78, t));
      fire = mix(fire, deepBlue, smoothstep(0.76, 1.0, t));
      col = mix(fire, col, smoothstep(0.65, 1.0, t));

      // Soft outer glow into revealed area
      if (dist < 0.0) {
        alpha = smoothstep(-0.055, 0.0, dist);
        col = mix(cyanFire, hotCore, smoothstep(-0.025, 0.0, dist));
      }
    }

    // Subtle blue sparks near the active flame front
    float sparkGrid = hash(floor(v_uv * vec2(110.0 * aspect, 110.0)) + floor(u_progress * 18.0));
    float nearFront = smoothstep(-0.04, 0.0, dist) * (1.0 - smoothstep(0.0, 0.045, dist));
    if (sparkGrid > 0.985 && nearFront > 0.2) {
      col = mix(cyanFire, hotCore, 0.7);
      alpha = max(alpha, 0.9);
    }

    gl_FragColor = vec4(col, alpha);
  }
`;

function createShader(gl, type, source) {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, source);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export function PaperBurnTransition() {
  const canvasRef = useRef(null);
  const glStateRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const initWebGL = () => {
      if (glStateRef.current) return glStateRef.current;
      const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: false });
      if (!gl) return null;

      const vs = createShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = createShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      if (!vs || !fs) return null;

      const prog = gl.createProgram();
      if (!prog) return null;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW
      );

      const aPos = gl.getAttribLocation(prog, "a_pos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      gl.useProgram(prog);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      glStateRef.current = {
        gl,
        uProgress: gl.getUniformLocation(prog, "u_progress"),
        uRes: gl.getUniformLocation(prog, "u_res"),
        uSeed: gl.getUniformLocation(prog, "u_seed"),
      };
      return glStateRef.current;
    };

    const runBurn = () => {
      if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
      const state = initWebGL();
      if (!state) return;

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      const { gl, uProgress, uRes, uSeed } = state;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
      gl.uniform1f(uSeed, Math.random() * 50);

      canvas.style.display = "block";
      const start = performance.now();
      const duration = 860; // 0.86s diagonal burn

      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        // Smooth ease-out curve
        const eased = 1 - Math.pow(1 - t, 2.2);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uProgress, eased);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        if (t < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          rafRef.current = 0;
          canvas.style.display = "none";
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    };

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) {
        return;
      }
      const anchor = e.target?.closest?.("a[href]");
      if (!anchor) return;
      // Only navbar (<header>) and footer (<footer>) internal links
      if (!anchor.closest("header, footer")) return;
      if (anchor.hasAttribute("download") || anchor.target === "_blank") return;

      const rawHref = anchor.getAttribute("href") || "";
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.includes("wa.me")
      ) {
        return;
      }

      let url;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      // Skip same-page anchor or exact same route
      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        return;
      }

      runBurn();
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9998] hidden h-full w-full"
    />
  );
}
