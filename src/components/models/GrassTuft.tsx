import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

type Props = {
  curve: THREE.CatmullRomCurve3;
};

export const GrassTufts = ({ curve }: Props) => {
  const tuftsRef = useRef<THREE.Group>(null);

  const { tufts } = useMemo(() => {
    const tuftsArray = [];

    const pathPts = curve.getPoints(100);

    const streamCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-7, 0, -5),
      new THREE.Vector3(-6, 0, -4),
      new THREE.Vector3(-5.2, 0, -3),
      new THREE.Vector3(-4.5, 0, -2),
      new THREE.Vector3(-4, 0, -1),
      new THREE.Vector3(-3.6, 0, 0),
    ]);
    const streamPts = streamCurve.getPoints(50);

    for (let i = 0; i < 200; i++) {
      const x = (Math.random() - 0.5) * 18;
      const z = (Math.random() - 0.5) * 18;

      let onPath = false;
      for (const point of pathPts) {
        const dist = Math.sqrt((x - point.x) ** 2 + (z - point.z) ** 2);
        if (dist < 0.8) {
          onPath = true;
          break;
        }
      }

      let inStream = false;
      for (const point of streamPts) {
        const dist = Math.sqrt((x - point.x) ** 2 + (z - point.z) ** 2);
        if (dist < 0.6) {
          inStream = true;
          break;
        }
      }

      if (!onPath && !inStream) {
        tuftsArray.push({
          position: [x, 0, z] as [number, number, number],
          rotation: Math.random() * Math.PI * 2,
          scale: 0.7 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 0.4,
        });
      }
    }

    return { tufts: tuftsArray, pathPoints: pathPts, streamPoints: streamPts };
  }, [curve]);

  useFrame(({ clock }) => {
    if (!tuftsRef.current) return;
    return tuftsRef.current.children.forEach((child, i) => {
      const tuft = tufts[i];
      if (tuft) {
        const grassGroup = child.children[0] as THREE.Group;
        if (grassGroup) {
          grassGroup.rotation.z =
            Math.sin(clock.elapsedTime * tuft.speed + tuft.phase) * 0.12;
        }
      }
    });
  });

  return (
    <group ref={tuftsRef}>
      {tufts.map(({ position, rotation, scale }, idx) => (
        <group key={idx} position={position} rotation={[0, rotation, 0]}>
          <group>
            <mesh position={[0, 0.2 * scale, 0]} castShadow>
              <boxGeometry args={[0.015, 0.3 * scale, 0.015]} />
              <meshStandardMaterial color="#3d6b2a" roughness={0.9} />
            </mesh>

            <mesh
              position={[0.1, 0.2 * scale, 0]}
              rotation={[0.2, 0, 0]}
              castShadow
            >
              <boxGeometry args={[0.015, 0.3 * scale, 0.015]} />
              <meshStandardMaterial color="#4a7a35" roughness={0.9} />
            </mesh>

            <mesh
              position={[0, 0.2 * scale, 0.4]}
              rotation={[0, 0, 0.2]}
              castShadow
            >
              <boxGeometry args={[0.015, 0.3 * scale, 0.015]} />
              <meshStandardMaterial color="#4a7a35" roughness={0.9} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
};
