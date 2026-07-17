"use client";
/**
 * The signature of the site: a scroll-driven camera journey through an abstract
 * luxury residence rendered in WebGL. Lighting evolves golden hour → warm interior
 * → soft ambient → spa → night skyline. Camera has inertia (never glued to the
 * wheel); mouse adds gentle parallax; floating material samples orbit each scene.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles, Environment, ContactShadows } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, DepthOfField } from "@react-three/postprocessing";

export type SceneProgress = { current: number }; // 0..1 raw scroll, smoothed internally

/* ---- camera & light keyframes: one per scene ---- */
const CAM_POS: [number, number, number][] = [
  [0, 1.6, 14],   // arrival — exterior
  [0, 1.4, 9],    // living
  [-3, 1.5, 5],   // kitchen
  [2.5, 1.4, 2],  // dining
  [0, 1.5, -2],   // suite
  [-2, 1.3, -6],  // spa
  [0, 2.2, -11]   // night terrace / CTA
];
const LOOK_AT: [number, number, number][] = [
  [0, 1.5, 0], [0, 1.3, -2], [-1, 1.2, -4], [1, 1.1, -6], [0, 1.2, -9], [-1, 1.1, -12], [0, 1.4, -20]
];
const LIGHT: string[] = ["#e8a25c", "#e0b07a", "#d8c39a", "#cbb488", "#c4a9c0", "#8fb8b4", "#5a6f9e"];
const FOG: string[] = ["#171008", "#1b130b", "#17130d", "#141009", "#120e10", "#0c1213", "#080a10"];

function lerp3(a: [number, number, number], b: [number, number, number], t: number, out: THREE.Vector3) {
  out.set(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
}

function Rig({ progress }: { progress: SceneProgress }) {
  const smooth = useRef(0);
  const mouse = useRef({ x: 0, y: 0 });
  const { camera, scene } = useThree();
  const pos = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const colA = useMemo(() => new THREE.Color(), []);
  const colB = useMemo(() => new THREE.Color(), []);
  const key = useRef<THREE.DirectionalLight>(null);

  useFrame((state, dt) => {
    // inertia: camera glides toward the scroll target, never snaps
    smooth.current += (progress.current - smooth.current) * Math.min(1, dt * 2.2);
    const t = smooth.current * (CAM_POS.length - 1);
    const i = Math.min(CAM_POS.length - 2, Math.floor(t));
    const f = t - i;
    const ease = f * f * (3 - 2 * f); // smoothstep between keyframes

    lerp3(CAM_POS[i], CAM_POS[i + 1], ease, pos);
    lerp3(LOOK_AT[i], LOOK_AT[i + 1], ease, look);

    // mouse parallax with its own inertia
    mouse.current.x += (state.pointer.x - mouse.current.x) * 0.04;
    mouse.current.y += (state.pointer.y - mouse.current.y) * 0.04;
    pos.x += mouse.current.x * 0.7;
    pos.y += mouse.current.y * 0.35;

    camera.position.copy(pos);
    camera.lookAt(look);

    // evolving light + fog
    colA.set(LIGHT[i]); colB.set(LIGHT[i + 1]); colA.lerp(colB, ease);
    if (key.current) key.current.color.copy(colA);
    colA.set(FOG[i]); colB.set(FOG[i + 1]); colA.lerp(colB, ease);
    (scene.fog as THREE.Fog | null)?.color.copy(colA);
    (scene.background as THREE.Color | null)?.copy(colA);
  });

  return (
    <>
      <directionalLight ref={key} position={[6, 8, 4]} intensity={2.4} />
      <ambientLight intensity={0.35} />
      <pointLight position={[0, 3, -8]} intensity={12} color="#c9a876" distance={14} />
    </>
  );
}

/* ---- abstract residence: colonnade, slabs, pendants ---- */
const ivory = "#d8cfbe", walnutC = "#4a3524", brassC = "#c9a876", stoneC = "#8a7c66";

function Residence() {
  const cols = useMemo(() => Array.from({ length: 8 }, (_, i) => i), []);
  return (
    <group>
      {/* floor plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -6]} receiveShadow>
        <planeGeometry args={[60, 80]} />
        <meshStandardMaterial color="#161310" roughness={0.35} metalness={0.1} />
      </mesh>
      {/* colonnade framing the walk */}
      {cols.map(i => (
        <group key={i}>
          <mesh position={[-4.2, 2.2, 10 - i * 4]}>
            <boxGeometry args={[0.5, 4.4, 0.5]} />
            <meshStandardMaterial color={ivory} roughness={0.6} />
          </mesh>
          <mesh position={[4.2, 2.2, 10 - i * 4]}>
            <boxGeometry args={[0.5, 4.4, 0.5]} />
            <meshStandardMaterial color={ivory} roughness={0.6} />
          </mesh>
        </group>
      ))}
      {/* marble monolith (kitchen island) */}
      <mesh position={[-2.2, 0.55, -4]} castShadow>
        <boxGeometry args={[2.6, 1.1, 1.1]} />
        <meshPhysicalMaterial color="#e9e2d4" roughness={0.15} clearcoat={0.6} clearcoatRoughness={0.3} />
      </mesh>
      {/* walnut dining slab */}
      <mesh position={[1.8, 0.72, -6.5]} rotation={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[3, 0.12, 1.1]} />
        <meshStandardMaterial color={walnutC} roughness={0.4} metalness={0.05} />
      </mesh>
      {/* brass pendant cluster */}
      {[-0.6, 0, 0.6].map((x, i) => (
        <group key={i} position={[1.8 + x, 2.4 - i * 0.15, -6.5]}>
          <mesh>
            <sphereGeometry args={[0.14, 24, 24]} />
            <meshStandardMaterial color={brassC} roughness={0.15} metalness={1} emissive="#8a6a34" emissiveIntensity={0.7} />
          </mesh>
          <mesh position={[0, 0.9, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 1.8, 6]} />
            <meshStandardMaterial color="#333" />
          </mesh>
        </group>
      ))}
      {/* spa stone bath */}
      <mesh position={[-1.5, 0.4, -12]} castShadow>
        <cylinderGeometry args={[1, 1.15, 0.8, 40]} />
        <meshStandardMaterial color={stoneC} roughness={0.5} />
      </mesh>
      {/* night skyline blocks in the distance */}
      {Array.from({ length: 14 }, (_, i) => (
        <mesh key={i} position={[(i - 7) * 3 + (i % 3), 2 + (i % 5), -34 - (i % 4) * 3]}>
          <boxGeometry args={[1.6, 4 + (i % 5) * 2, 1.6]} />
          <meshStandardMaterial color="#0e1420" emissive="#1d2c4a" emissiveIntensity={0.5} roughness={0.9} />
        </mesh>
      ))}
      <ContactShadows position={[0, 0.01, -6]} opacity={0.5} blur={2.4} far={6} scale={30} frames={1} />
    </group>
  );
}

/* ---- floating luxury material samples ---- */
const samples: { pos: [number, number, number]; kind: "marble" | "walnut" | "brass" | "travertine" | "leather" | "glass" }[] = [
  { pos: [-2.6, 2.3, 6], kind: "marble" },
  { pos: [2.8, 1.1, 3], kind: "brass" },
  { pos: [-3, 1.8, -1], kind: "walnut" },
  { pos: [3, 2.4, -5], kind: "travertine" },
  { pos: [-2.4, 2.1, -9], kind: "leather" },
  { pos: [2.4, 1.8, -13], kind: "glass" }
];

function MaterialSample({ pos, kind }: (typeof samples)[number]) {
  const mat =
    kind === "brass" ? <meshStandardMaterial color={brassC} metalness={1} roughness={0.18} /> :
    kind === "marble" ? <meshPhysicalMaterial color="#ece6da" roughness={0.12} clearcoat={0.8} /> :
    kind === "walnut" ? <meshStandardMaterial color={walnutC} roughness={0.45} /> :
    kind === "travertine" ? <meshStandardMaterial color="#c9bda3" roughness={0.7} /> :
    kind === "leather" ? <meshStandardMaterial color="#5c3f2e" roughness={0.8} /> :
    <meshPhysicalMaterial color="#ffffff" transmission={0.92} thickness={0.6} roughness={0.05} ior={1.5} />;
  return (
    <Float speed={1.1} rotationIntensity={0.5} floatIntensity={0.7}>
      <mesh position={pos} castShadow rotation={[0.4, 0.6, 0.1]}>
        {kind === "brass" ? <torusGeometry args={[0.34, 0.12, 24, 48]} /> : <boxGeometry args={[0.7, 0.7, 0.1]} />}
        {mat}
      </mesh>
    </Float>
  );
}

/**
 * Post-processing, mounted only once the WebGL context is live.
 * Guards against Next.js dev StrictMode double-mount, where EffectComposer
 * can construct against a disposed renderer (getContextAttributes() === null).
 */
function PostFX() {
  const gl = useThree(s => s.gl);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const ctx = gl.getContext();
    if (ctx && !ctx.isContextLost() && ctx.getContextAttributes()) setReady(true);
  }, [gl]);
  if (!ready) return null;
  return (
    <EffectComposer>
      <Bloom intensity={0.35} luminanceThreshold={0.75} mipmapBlur />
      <DepthOfField focusDistance={0.02} focalLength={0.06} bokehScale={2.2} />
      <Vignette darkness={0.55} offset={0.3} />
    </EffectComposer>
  );
}

export default function CinematicScene({ progress, quality }: { progress: SceneProgress; quality: "high" | "low" }) {
  return (
    <Canvas
      shadows={quality === "high"}
      dpr={quality === "high" ? [1, 1.8] : [1, 1.2]}
      camera={{ fov: 42, near: 0.1, far: 90, position: [0, 1.6, 14] }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ scene }) => {
        scene.fog = new THREE.Fog("#171008", 8, 46);
        scene.background = new THREE.Color("#171008");
      }}
    >
      <Rig progress={progress} />
      <Residence />
      {samples.map(s => <MaterialSample key={s.kind} {...s} />)}
      <Sparkles count={quality === "high" ? 90 : 40} size={1.6} speed={0.25} opacity={0.35} scale={[14, 6, 40]} position={[0, 2.5, -8]} color="#e8d5ae" />
      <Environment preset="apartment" />
      {quality === "high" && <PostFX />}
    </Canvas>
  );
}