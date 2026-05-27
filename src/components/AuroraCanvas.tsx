import { useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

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

  float hash(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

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

    vec2 delta = uv - uMouse;
    float d = length(delta);
    float ripple = sin(d * 25.0 - uTime * 5.5) * exp(-d * 7.0) * 0.025;
    uv += normalize(delta + 0.001) * ripple;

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

    vec3 darkBase = vec3(0.016, 0.016, 0.040);
    vec3 deepBlue = vec3(0.08,  0.15,  0.55);
    vec3 cyan     = vec3(0.0,   0.72,  0.88);
    vec3 purple   = vec3(0.42,  0.10,  0.82);
    vec3 teal     = vec3(0.04,  0.60,  0.48);

    vec3 col = mix(darkBase, deepBlue, clamp(f * 1.8, 0.0, 1.0));
    col = mix(col, cyan,    clamp(f * 3.2 - 0.6, 0.0, 1.0));
    col = mix(col, purple,  clamp(f * 4.5 - 2.2, 0.0, 1.0));
    col = mix(col, teal,    clamp(length(q) - 0.4, 0.0, 1.0));

    col += 0.04 * vec3(r.x * r.x, 0.0, r.y);
    col = pow(max(col, 0.0), vec3(1.25)) * 0.88;

    float vig = 1.0 - smoothstep(0.15, 0.95, length(uv - vec2(0.5)) * 1.9);
    col = mix(darkBase * 0.4, col, vig);

    gl_FragColor = vec4(col, 1.0);
  }
`;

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

  return (
    <mesh>
      <planeGeometry args={[size.width, size.height]} />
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

export default function AuroraCanvas() {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 1], near: 0, far: 2, zoom: 1 }}
      gl={{ antialias: false, alpha: false }}
      dpr={Math.min(window.devicePixelRatio, 1.5)}
      resize={{ scroll: false }}
    >
      <AuroraPlane />
    </Canvas>
  );
}
