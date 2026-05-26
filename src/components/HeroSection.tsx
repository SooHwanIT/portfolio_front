import { useRef, useEffect, Suspense, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { profile } from '../data/data';

// ─── GLSL Shaders ─────────────────────────────────────────────────────────────
const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform vec2  uMouse;

  varying vec2 vUv;

  // Hash (gradient noise base)
  float hash(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  // Value noise
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  // Fractional Brownian Motion
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(1.6,  1.2, -1.2,  1.6);
    for (int i = 0; i < 6; i++) {
      v += a * noise(p);
      p  = rot * p;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;

    // --- Mouse ripple ---
    vec2 delta = uv - uMouse;
    float d = length(delta);
    float ripple = sin(d * 25.0 - uTime * 5.5) * exp(-d * 7.0) * 0.025;
    uv += normalize(delta + 0.001) * ripple;

    // --- Domain warping (liquid motion) ---
    float t = uTime * 0.18;

    vec2 q = vec2(
      fbm(uv + t),
      fbm(uv + vec2(4.7, 1.8) + t * 0.75)
    );
    vec2 r = vec2(
      fbm(uv + 3.5 * q + vec2(1.7,  9.2) + t * 1.1),
      fbm(uv + 3.5 * q + vec2(8.3,  2.8) + t * 0.95)
    );
    float f = fbm(uv + 3.0 * r);

    // --- Aurora color palette ---
    vec3 darkBase = vec3(0.016, 0.016, 0.040);
    vec3 deepBlue = vec3(0.08,  0.15,  0.55);
    vec3 cyan     = vec3(0.0,   0.72,  0.88);
    vec3 purple   = vec3(0.42,  0.10,  0.82);
    vec3 teal     = vec3(0.04,  0.60,  0.48);

    vec3 col = mix(darkBase, deepBlue, clamp(f * 1.8, 0.0, 1.0));
    col = mix(col, cyan,    clamp(f * 3.2 - 0.6, 0.0, 1.0));
    col = mix(col, purple,  clamp(f * 4.5 - 2.2, 0.0, 1.0));
    col = mix(col, teal,    clamp(length(q) - 0.4, 0.0, 1.0));

    // Subtle brightness boost on the warp path
    col += 0.04 * vec3(r.x * r.x, 0.0, r.y);

    // Keep it dark and moody
    col = pow(max(col, 0.0), vec3(1.25)) * 0.88;

    // Edge vignette
    float vig = 1.0 - smoothstep(0.15, 0.95, length(uv - vec2(0.5)) * 1.9);
    col = mix(darkBase * 0.4, col, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

// ─── Aurora Mesh ──────────────────────────────────────────────────────────────
function AuroraPlane() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const mouseRef = useRef(new THREE.Vector2(0.5, 0.5));
  const smoothMouseRef = useRef(new THREE.Vector2(0.5, 0.5));
  const { size } = useThree();

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouseRef.current.set(
        e.clientX / window.innerWidth,
        1 - e.clientY / window.innerHeight,
      );
    };
    window.addEventListener('mousemove', handleMouse, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  useFrame((state) => {
    if (!matRef.current) return;
    smoothMouseRef.current.lerp(mouseRef.current, 0.06);
    matRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    matRef.current.uniforms.uMouse.value.copy(smoothMouseRef.current);
  });

  const w = size.width;
  const h = size.height;

  return (
    <mesh>
      <planeGeometry args={[w, h]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTime: { value: 0 },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        }}
      />
    </mesh>
  );
}

// ─── Text Reveal ──────────────────────────────────────────────────────────────
const CHARS = '최수환'.split('');

function CharReveal({
  char,
  delay,
  skipAnim,
}: {
  char: string;
  delay: number;
  skipAnim: boolean;
}) {
  return (
    <motion.span
      initial={skipAnim ? { opacity: 0 } : { opacity: 0, y: 60, rotateX: -90 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={
        skipAnim
          ? { duration: 0.3 }
          : { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }
      }
      className="inline-block"
      style={{ transformOrigin: 'bottom center' }}
    >
      {char}
    </motion.span>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
export function HeroSection() {
  const [ready, setReady] = useState(false);
  const prefersReducedMotion = useReducedMotion() ?? false;

  // WebGL only on fine-pointer (desktop/mouse) devices without reduced-motion preference
  const showWebGL =
    !prefersReducedMotion &&
    typeof window !== 'undefined' &&
    !window.matchMedia('(pointer: coarse)').matches;

  useEffect(() => {
    const t = setTimeout(() => setReady(true), prefersReducedMotion ? 0 : 200);
    return () => clearTimeout(t);
  }, [prefersReducedMotion]);

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Helpers: return reduced or full motion props
  const rm = prefersReducedMotion;

  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* ── Background: WebGL aurora (desktop) or static gradient (mobile / reduced-motion) ── */}
      <div className="absolute inset-0 z-0">
        {showWebGL ? (
          <Canvas
            orthographic
            camera={{ position: [0, 0, 1], near: 0, far: 2, zoom: 1 }}
            gl={{ antialias: false, alpha: false }}
            dpr={Math.min(window.devicePixelRatio, 1.5)}
            resize={{ scroll: false }}
          >
            <Suspense fallback={null}>
              <AuroraPlane />
            </Suspense>
          </Canvas>
        ) : (
          <div
            className="w-full h-full"
            style={{
              background:
                'radial-gradient(ellipse at 30% 50%, rgba(8,15,55,1) 0%, rgba(2,6,23,1) 60%), radial-gradient(ellipse at 70% 30%, rgba(30,10,60,0.6) 0%, transparent 50%)',
            }}
          />
        )}
      </div>

      {/* ── Noise Texture Overlay ── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none opacity-30"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
          backgroundSize: '200px 200px',
          mixBlendMode: 'overlay',
        }}
      />

      {/* ── Content ── */}
      <AnimatePresence>
        {ready && (
          <div className="relative z-10 text-center px-6 select-none">
            {/* Role label */}
            <motion.p
              initial={rm ? { opacity: 0 } : { opacity: 0, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, letterSpacing: '0.35em' }}
              transition={rm ? { duration: 0.3 } : { duration: 1, delay: 0.2 }}
              className="font-mono text-xs md:text-sm text-accent-cyan mb-6 tracking-[0.35em] uppercase"
            >
              {profile.role}
            </motion.p>

            {/* Name — character reveal */}
            <div
              className="text-7xl md:text-9xl lg:text-[11rem] font-black leading-none mb-4 tracking-tighter"
              style={{ perspective: '600px' }}
            >
              {CHARS.map((ch, i) => (
                <CharReveal
                  key={ch + i}
                  char={ch}
                  delay={0.5 + i * 0.12}
                  skipAnim={rm}
                />
              ))}
            </div>

            {/* English name slide-in */}
            <motion.h2
              initial={rm ? { opacity: 0 } : { opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={rm ? { duration: 0.3 } : { duration: 0.8, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-lg md:text-2xl font-medium text-white/30 tracking-[0.2em] mb-10"
            >
              {profile.nameEn.toUpperCase()}
            </motion.h2>

            {/* Tagline */}
            <motion.p
              initial={rm ? { opacity: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={rm ? { duration: 0.3 } : { duration: 0.8, delay: 1.25 }}
              className="text-sm md:text-base text-white/55 max-w-sm md:max-w-lg mx-auto leading-relaxed mb-12"
            >
              {profile.tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={rm ? { opacity: 0 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={rm ? { duration: 0.3 } : { duration: 0.7, delay: 1.45 }}
              className="flex items-center justify-center gap-4"
            >
              <button
                onClick={scrollToAbout}
                data-cursor
                className="group relative px-7 py-3 rounded-full font-mono text-sm font-semibold overflow-hidden transition-all duration-300"
                style={{
                  background: 'rgba(0,229,255,0.1)',
                  border: '1px solid rgba(0,229,255,0.4)',
                  color: '#00e5ff',
                }}
              >
                <span className="relative z-10">포트폴리오 보기</span>
                <span
                  className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                  style={{ background: 'rgba(0,229,255,0.15)' }}
                />
              </button>

              <a
                href={`mailto:${profile.email}`}
                data-cursor
                className="px-7 py-3 rounded-full font-mono text-sm font-semibold text-white/50 hover:text-white transition-colors duration-300"
                style={{ border: '1px solid rgba(255,255,255,0.12)' }}
              >
                Contact
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── Scroll Hint ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={rm ? { duration: 0.3 } : { delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={rm ? {} : { y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-px h-12"
          style={{
            background:
              'linear-gradient(to bottom, rgba(0,229,255,0.7), transparent)',
          }}
        />
        <span className="font-mono text-[10px] tracking-[0.3em] text-white/25 uppercase">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
