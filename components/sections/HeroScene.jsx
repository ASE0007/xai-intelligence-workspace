"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 2200;
const ACCENT_COLOR = "#8385f6";

// A loose, roughly spherical cloud -- "raw data" with no structure yet.
function buildRawPositions(count) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 6.2 * Math.cbrt(Math.random());
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
    positions[i * 3 + 2] = r * Math.cos(phi) * 0.8 - 1;
  }
  return positions;
}

// A precise grid -- "structured intelligence".
function buildGridPositions(count) {
  const positions = new Float32Array(count * 3);
  const cols = Math.ceil(Math.sqrt(count * 1.9));
  const rows = Math.ceil(count / cols);
  const spacing = 0.34;
  const offsetX = ((cols - 1) * spacing) / 2;
  const offsetY = ((rows - 1) * spacing) / 2;
  for (let i = 0; i < count; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    positions[i * 3] = col * spacing - offsetX;
    positions[i * 3 + 1] = row * spacing - offsetY;
    positions[i * 3 + 2] = 0;
  }
  return positions;
}

function smoothstep(t) {
  const clamped = Math.min(1, Math.max(0, t));
  return clamped * clamped * (3 - 2 * clamped);
}

function ParticleField({ progressRef }) {
  const pointsRef = useRef(null);
  const rawPositions = useMemo(() => buildRawPositions(PARTICLE_COUNT), []);
  const gridPositions = useMemo(() => buildGridPositions(PARTICLE_COUNT), []);
  const workingPositions = useMemo(
    () => new Float32Array(rawPositions),
    [rawPositions]
  );
  const { viewport } = useThree();

  useFrame((state) => {
    const geometry = pointsRef.current?.geometry;
    if (!geometry) return;

    const eased = smoothstep(progressRef.current);
    const positions = geometry.attributes.position.array;
    const cursorInfluence = (1 - eased) * 0.7;
    const mx = state.pointer.x * viewport.width * 0.35 * cursorInfluence;
    const my = state.pointer.y * viewport.height * 0.35 * cursorInfluence;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const ix = i * 3;
      const iy = ix + 1;
      const iz = ix + 2;

      const targetX =
        THREE.MathUtils.lerp(rawPositions[ix], gridPositions[ix], eased) + mx;
      const targetY =
        THREE.MathUtils.lerp(rawPositions[iy], gridPositions[iy], eased) + my;
      const targetZ = THREE.MathUtils.lerp(
        rawPositions[iz],
        gridPositions[iz],
        eased
      );

      positions[ix] += (targetX - positions[ix]) * 0.08;
      positions[iy] += (targetY - positions[iy]) * 0.08;
      positions[iz] += (targetZ - positions[iz]) * 0.08;
    }

    geometry.attributes.position.needsUpdate = true;

    // A very slow overall rotation while still "raw" -- settles to still
    // once the grid has formed, reinforcing the sense of coming to rest.
    if (pointsRef.current) {
      pointsRef.current.rotation.y = (1 - eased) * 0.25 * Math.sin(state.clock.elapsedTime * 0.15);
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={workingPositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color={ACCENT_COLOR}
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.85}
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroScene({ progressRef }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ParticleField progressRef={progressRef} />
    </Canvas>
  );
}
