"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CylindricalSceneProps {
  progressRef: React.MutableRefObject<number>;
  projectCount: number;
}

function CylindricalArcSurface({ progressRef, projectCount }: CylindricalSceneProps) {
  const trackGroupRef = useRef<THREE.Group>(null);
  const smoothProgress = useRef(0);

  const radius = 13;
  const arcSpan = Math.max(1.2, (projectCount - 1) * 0.36);

  const { lineObjects, disposables } = useMemo(() => {
    const segments = 72;
    const halfArc = arcSpan / 2 + 0.75;
    const topPts: THREE.Vector3[] = [];
    const bottomPts: THREE.Vector3[] = [];

    for (let i = 0; i <= segments; i += 1) {
      const t = i / segments;
      const theta = -halfArc + t * (halfArc * 2);
      const x = Math.sin(theta) * radius;
      const z = radius - Math.cos(theta) * radius;
      // Subtle concave dip toward the center to match the curved card baseline
      const dip = Math.cos(theta * 1.15) * 0.24;
      topPts.push(new THREE.Vector3(x, 0.95 - dip, -z));
      bottomPts.push(new THREE.Vector3(x, -2.55 - dip, -z));
    }

    const arcMat = new THREE.LineBasicMaterial({
      color: "#292929",
      transparent: true,
      opacity: 0.9,
    });
    const ribMat = new THREE.LineBasicMaterial({
      color: "#1b1b1b",
      transparent: true,
      opacity: 0.65,
    });

    const topGeo = new THREE.BufferGeometry().setFromPoints(topPts);
    const bottomGeo = new THREE.BufferGeometry().setFromPoints(bottomPts);

    const objects: THREE.Line[] = [
      new THREE.Line(topGeo, arcMat),
      new THREE.Line(bottomGeo, arcMat),
    ];
    const geos: THREE.BufferGeometry[] = [topGeo, bottomGeo];

    for (let i = 0; i <= projectCount; i += 1) {
      const theta = -arcSpan / 2 - 0.18 + i * 0.36;
      const x = Math.sin(theta) * radius;
      const z = -(radius - Math.cos(theta) * radius);
      const dip = Math.cos(theta * 1.15) * 0.24;
      const ribGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, -2.55 - dip, z),
        new THREE.Vector3(x, 0.95 - dip, z),
      ]);
      geos.push(ribGeo);
      objects.push(new THREE.Line(ribGeo, ribMat));
    }

    return {
      lineObjects: objects,
      disposables: { geos, mats: [arcMat, ribMat] },
    };
  }, [arcSpan, projectCount]);

  useEffect(() => {
    return () => {
      disposables.geos.forEach((g) => g.dispose());
      disposables.mats.forEach((m) => m.dispose());
    };
  }, [disposables]);

  useFrame(() => {
    if (!trackGroupRef.current) return;
    smoothProgress.current += (progressRef.current - smoothProgress.current) * 0.14;
    const targetAngle = (smoothProgress.current - 0.5) * -arcSpan * 0.85;
    trackGroupRef.current.rotation.y = targetAngle;
  });

  return (
    <group position={[0, -0.15, -1.5]}>
      <group ref={trackGroupRef}>
        {lineObjects.map((lineObj, idx) => (
          <primitive key={idx} object={lineObj} />
        ))}
      </group>
    </group>
  );
}

export function ProjectsCylindricalCanvas({ progressRef, projectCount }: CylindricalSceneProps) {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={container}
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
      aria-hidden="true"
    >
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 9.5], fov: 38, near: 0.1, far: 50 }}
      >
        <CylindricalArcSurface progressRef={progressRef} projectCount={projectCount} />
      </Canvas>
    </div>
  );
}
