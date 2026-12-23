import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LaptopModelProps {
  /** 0 = closed, ~1.92 rad (110 deg) = open */
  lidAngle: number;
  /** 0..1 opacity for screen content fade-in */
  screenOpacity?: number;
  /** Swappable screen text */
  screenLogo?: string;
  screenHeadline?: string;
  screenAccent?: string;
  /** Normalized pointer (-1..1) for up to 8 deg tilt */
  pointer?: { x: number; y: number };
  /** Base rotation Y in radians */
  baseRotY?: number;
  /** Base Y offset (for float-in) */
  baseY?: number;
  /** Continuous gentle hover motion */
  floatActive?: boolean;
  /** Lower-poly / simpler materials on mobile */
  isMobile?: boolean;
  paused?: boolean;
}

export const LaptopModel: React.FC<LaptopModelProps> = ({
  lidAngle,
  screenOpacity = 1,
  screenLogo = 'RISHABH RANA',
  screenHeadline = 'ROBOTICS · EDGE-AI · SYSTEMS',
  screenAccent = '#008060',
  pointer = { x: 0, y: 0 },
  baseRotY = 0,
  baseY = 0,
  floatActive = true,
  isMobile = false,
  paused = false,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);

  // Procedural swappable screen texture (zero external image assets, < 50 KB)
  const screenTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = isMobile ? 512 : 1024;
    canvas.height = isMobile ? 320 : 640;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Glossy dark gradient backdrop
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, '#071318');
      grad.addColorStop(0.55, '#0b1922');
      grad.addColorStop(1, '#111827');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Subtle glossy diagonal sheen
      const sheen = ctx.createLinearGradient(0, 0, canvas.width * 0.7, canvas.height * 0.7);
      sheen.addColorStop(0, 'rgba(255,255,255,0.10)');
      sheen.addColorStop(0.5, 'rgba(255,255,255,0.02)');
      sheen.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Accent glow orb
      const orb = ctx.createRadialGradient(
        canvas.width * 0.5,
        canvas.height * 0.45,
        10,
        canvas.width * 0.5,
        canvas.height * 0.45,
        canvas.width * 0.42
      );
      orb.addColorStop(0, `${screenAccent}55`);
      orb.addColorStop(1, 'transparent');
      ctx.fillStyle = orb;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Minimal grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      const step = canvas.width / 16;
      for (let x = 0; x < canvas.width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Site Logo & Hero Line
      ctx.textAlign = 'center';
      ctx.fillStyle = '#34d399';
      ctx.font = `600 ${isMobile ? 13 : 24}px "JetBrains Mono", monospace`;
      ctx.fillText('PORTFOLIO // STOREFRONT v2.0', canvas.width / 2, canvas.height * 0.36);

      ctx.fillStyle = '#f9fafb';
      ctx.font = `700 ${isMobile ? 34 : 68}px "Space Grotesk", sans-serif`;
      ctx.fillText(screenLogo, canvas.width / 2, canvas.height * 0.50);

      ctx.fillStyle = '#9ca3af';
      ctx.font = `500 ${isMobile ? 15 : 28}px "Inter", sans-serif`;
      ctx.fillText(screenHeadline, canvas.width / 2, canvas.height * 0.62);

      // Bottom status pill
      ctx.fillStyle = 'rgba(0, 128, 96, 0.25)';
      const pillW = canvas.width * 0.34;
      const pillH = canvas.height * 0.08;
      ctx.fillRect(
        (canvas.width - pillW) / 2,
        canvas.height * 0.72,
        pillW,
        pillH
      );
      ctx.fillStyle = '#6ee7b7';
      ctx.font = `600 ${isMobile ? 11 : 20}px "JetBrains Mono", monospace`;
      ctx.fillText('● SYSTEMS ONLINE', canvas.width / 2, canvas.height * 0.77);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [screenLogo, screenHeadline, screenAccent, isMobile]);

  useEffect(() => {
    return () => screenTexture.dispose();
  }, [screenTexture]);

  useFrame((state, delta) => {
    if (!rootRef.current || !lidRef.current) return;

    // Smooth lid angle
    lidRef.current.rotation.x = THREE.MathUtils.lerp(
      lidRef.current.rotation.x,
      -lidAngle,
      1 - Math.exp(-delta * 7)
    );

    // Pointer tilt up to 8 degrees (~0.14 rad)
    const maxTilt = THREE.MathUtils.degToRad(8);
    const targetTiltX = -pointer.y * maxTilt;
    const targetTiltZ = -pointer.x * maxTilt * 0.65;
    const targetRotY = baseRotY + pointer.x * maxTilt;

    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      targetTiltX,
      1 - Math.exp(-delta * 6)
    );
    rootRef.current.rotation.z = THREE.MathUtils.lerp(
      rootRef.current.rotation.z,
      targetTiltZ,
      1 - Math.exp(-delta * 6)
    );
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      targetRotY,
      1 - Math.exp(-delta * 6)
    );

    const bob =
      floatActive && !paused
        ? Math.sin(state.clock.elapsedTime * 1.4) * 0.05
        : 0;
    rootRef.current.position.y = THREE.MathUtils.lerp(
      rootRef.current.position.y,
      baseY + bob,
      1 - Math.exp(-delta * 6)
    );
  });

  // Unbranded sleek dark aluminum laptop dimensions
  const width = 2.8;
  const depth = 1.92;
  const baseThickness = 0.075;

  return (
    <group ref={rootRef} position={[0, baseY, 0]}>
      {/* Base Chassis */}
      <mesh position={[0, 0, 0]} castShadow={!isMobile} receiveShadow={!isMobile}>
        <boxGeometry args={[width, baseThickness, depth]} />
        <meshStandardMaterial
          color="#1f242d"
          metalness={0.82}
          roughness={0.28}
        />
      </mesh>

      {/* Recessed Keyboard Deck */}
      <mesh position={[0, baseThickness / 2 + 0.002, -0.14]}>
        <planeGeometry args={[2.42, 0.96]} />
        <meshStandardMaterial color="#0d1015" roughness={0.75} metalness={0.2} />
      </mesh>

      {/* Trackpad */}
      <mesh position={[0, baseThickness / 2 + 0.003, 0.56]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.92, 0.56]} />
        <meshStandardMaterial color="#272d38" metalness={0.65} roughness={0.3} />
      </mesh>

      {/* Hinge Cylinder */}
      <mesh position={[0, baseThickness / 2, -depth / 2 + 0.03]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.032, 0.032, 2.2, isMobile ? 8 : 16]} />
        <meshStandardMaterial color="#11141a" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Hinged Lid (pivots at back edge: z = -depth / 2) */}
      <group
        ref={lidRef}
        position={[0, baseThickness / 2, -depth / 2 + 0.03]}
        rotation={[0, 0, 0]}
      >
        {/* Lid Outer Shell (unbranded matte-anodized aluminum) */}
        <mesh
          position={[0, 0.025, depth / 2 - 0.03]}
          castShadow={!isMobile}
        >
          <boxGeometry args={[width, 0.042, depth - 0.02]} />
          <meshStandardMaterial
            color="#232934"
            metalness={0.84}
            roughness={0.26}
          />
        </mesh>

        {/* Minimal Unbranded Geometric Slit on Lid Back */}
        <mesh
          position={[0, 0.047, depth / 2 - 0.03]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.11, 0.135, isMobile ? 16 : 32]} />
          <meshStandardMaterial
            color="#34d399"
            emissive="#008060"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* Inner Display Bezel (faces downward when closed, forward when lidAngle ~110 deg) */}
        <mesh
          position={[0, 0.002, depth / 2 - 0.03]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[width - 0.06, depth - 0.08]} />
          <meshStandardMaterial color="#05070a" roughness={0.2} metalness={0.1} />
        </mesh>

        {/* Active Screen Display with Swappable Texture */}
        <mesh
          position={[0, 0.001, depth / 2 - 0.03]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[width - 0.18, depth - 0.22]} />
          <meshStandardMaterial
            map={screenTexture}
            emissiveMap={screenTexture}
            emissive="#ffffff"
            emissiveIntensity={0.85 * screenOpacity}
            transparent
            opacity={Math.max(0.08, screenOpacity)}
            roughness={0.12}
            metalness={0.05}
          />
        </mesh>
      </group>
    </group>
  );
};
