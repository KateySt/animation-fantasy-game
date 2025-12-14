import { useMemo } from "react";
import * as THREE from "three";

type Props = {
  curve: THREE.CatmullRomCurve3;
};

export const StonePath = ({ curve }: Props) => {
  const stones = useMemo(() => {
    const stoneArray = [];
    const points = curve.getPoints(80);

    for (let i = 0; i < points.length; i++) {
      const point = points[i];
      const tangent = curve.getTangentAt(i / points.length);
      const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

      for (let row = -1; row <= 1; row++) {
        for (let col = 0; col < 2; col++) {
          const stone = {
            position: new THREE.Vector3(
              point.x + normal.x * row * 0.2 + (Math.random() - 0.5) * 0.08,
              0.02 + Math.random() * 0.01,
              point.z + normal.z * row * 0.2 + (Math.random() - 0.5) * 0.08
            ),
            rotation: Math.random() * Math.PI * 2,
            scale: 0.15 + Math.random() * 0.05,
            color:
              i % 3 === 0 ? "#6B7280" : i % 3 === 1 ? "#8B8680" : "#9CA3AF",
          };
          stoneArray.push(stone);
        }
      }
    }

    return stoneArray;
  }, [curve]);

  return (
    <group>
      {stones.map((stone, idx) => (
        <mesh
          key={idx}
          position={stone.position}
          rotation={[0, stone.rotation, 0]}
          castShadow
        >
          <cylinderGeometry args={[stone.scale, stone.scale * 0.9, 0.05, 6]} />
          <meshStandardMaterial
            color={stone.color}
            roughness={0.95}
            metalness={0.1}
          />
        </mesh>
      ))}
    </group>
  );
};
