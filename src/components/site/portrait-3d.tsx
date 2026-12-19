"use client";

import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { identity } from "@/lib/content";

/*
 * public/hero/portrait.webp is the cut-out photo cropped to the person;
 * portrait-depth.webp is a hand-built depth map (face dome + nose + body
 * volume, positioned with Apple Vision face detection). The shader shifts each
 * pixel by its depth to fake a 3D head turn.
 */
const SRC = "/hero/portrait.webp";
const DEPTH = "/hero/portrait-depth.webp";
const ASPECT = 724 / 1013;
const FACE_X = 0.521; // face centre, as a fraction of the cropped width

/* Camera-style focus, in texels of the photo (it is shown at roughly one screen pixel per texel). */
const DOF = 10; // extra blur from just under the chin down to the bottom: the face stays sharp
const FOCUS_PULL = 16; // blur the photo starts with, pulled into focus once the loader is gone
const SCROLL_BLUR = 9; // blur added by the end of the hero scroll, as if focus moved past him

const VERT = `
attribute vec2 p;
varying vec2 uv;
void main() {
  uv = vec2(p.x * 0.5 + 0.5, 0.5 - p.y * 0.5);
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
varying vec2 uv;
uniform sampler2D u_color;
uniform sampler2D u_depth;
uniform vec2 u_off;     // look direction, -1..1
uniform vec2 u_px;      // one texel
uniform float u_blur;   // blur radius over the whole photo, in texels
uniform float u_dof;    // extra blur radius towards the bottom, in texels

// Bokeh-style blur: 16 taps on a golden-angle spiral. The texture is premultiplied, so averaging is exact.
vec4 blurred(vec2 st, float r) {
  if (r < 0.35) return texture2D(u_color, st);
  vec4 acc = vec4(0.0);
  for (int i = 0; i < 16; i++) {
    float fi = float(i);
    float rad = sqrt((fi + 0.5) / 16.0) * r;
    float a = fi * 2.39996;
    acc += texture2D(u_color, st + vec2(cos(a), sin(a)) * rad * u_px);
  }
  return acc / 16.0;
}

void main() {
  vec2 q = uv;

  // two-step parallax: re-read depth at the shifted point for a steadier result
  float d0 = texture2D(u_depth, q).r;
  vec2 o = u_off * (d0 - 0.42) * 0.05;
  float d1 = texture2D(u_depth, q - o).r;
  o = u_off * (d1 - 0.42) * 0.05;
  vec2 st = q - o;

  // depth of field: sharp face, softer and softer from under the chin to the bottom
  float dof = u_dof * smoothstep(0.42, 0.95, st.y); // the chin sits at ~0.43
  vec4 c = blurred(st, u_blur + dof);

  // grade: a touch more saturation and contrast
  vec3 rgb = c.rgb / max(c.a, 0.001);
  float luma = dot(rgb, vec3(0.299, 0.587, 0.114));
  rgb = mix(vec3(luma), rgb, 1.14);
  rgb = (rgb - 0.5) * 1.07 + 0.5;

  // relief lighting from the depth gradient; the light follows the look direction
  float dx = texture2D(u_depth, st + vec2(u_px.x * 3.0, 0.0)).r - texture2D(u_depth, st - vec2(u_px.x * 3.0, 0.0)).r;
  float dy = texture2D(u_depth, st + vec2(0.0, u_px.y * 3.0)).r - texture2D(u_depth, st - vec2(0.0, u_px.y * 3.0)).r;
  vec3 n = normalize(vec3(-dx * 7.0, dy * 7.0, 1.0));
  vec3 l = normalize(vec3(u_off.x * 0.7, -u_off.y * 0.7 + 0.25, 1.0));
  rgb *= 0.88 + 0.2 * dot(n, l);

  // soften the hard photo edge on the right and along the bottom
  float edge = smoothstep(0.0, 0.1, 1.0 - st.x) * smoothstep(0.0, 0.05, 1.0 - st.y);
  gl_FragColor = vec4(rgb * c.a, c.a) * edge;
}`;

type Frame = { x: number; y: number };

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Sets up WebGL; returns a draw(frame) function, or null if WebGL isn't available. */
async function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const [color, depth] = await Promise.all([loadImage(SRC), loadImage(DEPTH)]);
  const upload = (img: HTMLImageElement, unit: number, name: string) => {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(prog, name), unit);
  };
  upload(color, 0, "u_color");
  upload(depth, 1, "u_depth");
  gl.uniform2f(gl.getUniformLocation(prog, "u_px"), 1 / color.width, 1 / color.height);
  const uOff = gl.getUniformLocation(prog, "u_off");
  const uBlur = gl.getUniformLocation(prog, "u_blur");
  gl.uniform1f(gl.getUniformLocation(prog, "u_dof"), DOF);

  return (f: Frame, blur: number) => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * dpr);
    const h = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uOff, f.x, f.y);
    gl.uniform1f(uBlur, blur);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };
}

type Burst = { id: number; x: number; y: number };

/**
 * The hero portrait: WebGL depth parallax + CSS 3D tilt that follow the
 * pointer, sway on their own on touch screens, and turn a little with scroll.
 * Camera-style focus: the face is sharp and the suit softens below it, the photo
 * is pulled into focus after the loader and blurs a little as you scroll away.
 * On click the photo spins with a star burst. Reduced motion
 * gets the still photo.
 */
export default function Portrait3D({
  progress,
  ready,
  reduced,
}: {
  progress: MotionValue<number>;
  ready: boolean;
  reduced: boolean;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [glReady, setGlReady] = useState(false);
  const [bursts, setBursts] = useState<Burst[]>([]);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const spin = useMotionValue(0);
  const pop = useMotionValue(1);
  const focus = useMotionValue(reduced ? 0 : FOCUS_PULL);
  const scrollScale = useTransform(progress, (v) => 1 + Math.min(1, v) * 0.1);
  const scale = useTransform([scrollScale, pop], ([a, b]: number[]) => a * b);

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    const box = boxRef.current;
    if (!canvas || !box) return;

    let draw: ((f: Frame, blur: number) => void) | null = null;
    let raf = 0;
    let visible = true;
    let alive = true;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let lastPointer = -1e9;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      target.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.y = (e.clientY / window.innerHeight) * 2 - 1;
      lastPointer = performance.now();
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(box);

    function loop(now: number) {
      raf = 0;
      if (!alive || !visible) return;
      // no mouse for a while (or a touch screen): sway on its own
      const idle = coarse || now - lastPointer > 2500;
      const tx = idle ? Math.sin(now / 1400) * 0.75 : target.x;
      const ty = idle ? Math.sin(now / 1900) * 0.3 : target.y;
      // scrolling turns the head a little to the right
      const sx = Math.min(1, progress.get()) * 0.9;
      cur.x += (tx + sx - cur.x) * 0.07;
      cur.y += (ty - cur.y) * 0.07;
      draw?.(cur, focus.get() + Math.min(1, progress.get()) * SCROLL_BLUR);
      tiltY.set(cur.x * 9);
      tiltX.set(-cur.y * 6);

      raf = requestAnimationFrame(loop);
    }

    createRenderer(canvas)
      .then((d) => {
        if (!alive || !d) return;
        draw = d;
        d({ x: 0, y: 0 }, focus.get());
        setGlReady(true);
      })
      .catch(() => {
        /* WebGL failed — the plain photo stays visible */
      });
    raf = requestAnimationFrame(loop);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduced, progress, tiltX, tiltY, focus]);

  // once the loader is gone, pull the photo into focus like a camera
  useEffect(() => {
    if (!ready || reduced) return;
    // slow enough to still be settling after the loader panel has slid away
    const a = animate(focus, 0, { duration: 2.4, delay: 0.35, ease: [0.33, 1, 0.68, 1] });
    return () => a.stop();
  }, [ready, reduced, focus]);

  const spinIt = (e: React.MouseEvent) => {
    if (reduced) return;
    e.stopPropagation();
    const b = { id: Date.now(), x: e.clientX, y: e.clientY };
    setBursts((list) => [...list, b]);
    window.setTimeout(() => setBursts((list) => list.filter((i) => i.id !== b.id)), 1000);
    animate(spin, spin.get() + 360, { type: "spring", stiffness: 60, damping: 13 });
    animate(pop, [1, 0.9, 1.06, 1], { duration: 0.7, times: [0, 0.25, 0.6, 1] });
  };

  const photo = (
    <>
      {/* plain photo: first paint, reduced motion, or no WebGL */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={SRC}
        alt={`Portrait of ${identity.name}`}
        className="absolute inset-0 h-full w-full select-none object-contain object-bottom transition-opacity duration-500"
        style={{
          opacity: glReady ? 0 : 1,
          maskImage: "linear-gradient(to left, transparent 0%, #000 10%), linear-gradient(to top, transparent 0%, #000 5%)",
          maskComposite: "intersect",
          WebkitMaskImage: "linear-gradient(to left, transparent 0%, #000 10%), linear-gradient(to top, transparent 0%, #000 5%)",
          WebkitMaskComposite: "source-in",
        }}
        draggable={false}
        fetchPriority="high"
      />
      <canvas
        ref={canvasRef}
        aria-hidden
        className="absolute inset-0 h-full w-full transition-opacity duration-500"
        style={{ opacity: glReady ? 1 : 0 }}
      />
    </>
  );

  return (
    <div
      className="absolute bottom-0 left-1/2 h-[74%] sm:h-[84%] lg:h-[91%]"
      style={{ aspectRatio: `${ASPECT}`, transform: `translateX(-${FACE_X * 100}%)`, perspective: "1300px" }}
    >
      {/* the click handler sits on this outer layer: inside a 3D context the browser
          often hit-tests a parent plane instead of the photo, so clicks land here */}
      <motion.div
        ref={boxRef}
        onClick={reduced ? undefined : spinIt}
        title={reduced ? undefined : "Click me"}
        className={reduced ? "relative h-full w-full" : "relative h-full w-full cursor-pointer"}
        initial={{ opacity: 0, y: 140, rotateX: 28 }}
        animate={ready ? { opacity: 1, y: 0, rotateX: 0 } : undefined}
        transition={{ duration: 1.3, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "50% 100%", transformStyle: "preserve-3d" }}
      >
        {reduced ? (
          <div className="relative h-full w-full">{photo}</div>
        ) : (
          // tilts with the pointer and scroll
          <motion.div
            style={{ rotateX: tiltX, rotateY: tiltY, scale, transformOrigin: "50% 85%", transformStyle: "preserve-3d" }}
            className="relative h-full w-full"
          >
            <motion.div style={{ rotateY: spin }} className="absolute inset-0">
              {photo}
            </motion.div>
          </motion.div>
        )}
      </motion.div>

      {/* star burst at the click point; portalled so it draws above the words and tapes */}
      {bursts.length > 0 &&
        createPortal(
          <AnimatePresence>
            {bursts.map((b) => (
              <span key={b.id} className="pointer-events-none fixed z-[45]" style={{ left: b.x, top: b.y }} aria-hidden>
                {Array.from({ length: 10 }, (_, i) => {
                  const ang = (i / 10) * Math.PI * 2;
                  const dist = 70 + (i % 3) * 30;
                  return (
                    <motion.span
                      key={i}
                      className={`absolute -ml-3.5 -mt-3.5 ${i % 2 ? "text-ink" : "text-red"}`}
                      initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
                      animate={{
                        x: Math.cos(ang) * dist,
                        y: Math.sin(ang) * dist,
                        scale: [0.3, 1.2, 0.8],
                        opacity: [1, 1, 0],
                        rotate: 200,
                      }}
                      transition={{
                        duration: 0.95,
                        ease: [0.16, 1, 0.3, 1],
                        opacity: { duration: 0.95, times: [0, 0.65, 1] },
                        scale: { duration: 0.95, times: [0, 0.35, 1] },
                      }}
                    >
                      <Star size={28} fill="currentColor" strokeWidth={0} />
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
