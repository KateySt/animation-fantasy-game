import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import * as THREE from "three";

export const useCameraController = () => {
  const { camera } = useThree();

  const basePosition = { x: 0, y: 2.5, z: 5 };
  const targetPosition = useRef({ ...basePosition });
  const targetRotation = useRef({ x: 0, y: 0 });

  useEffect(() => {
    camera.position.set(basePosition.x, basePosition.y, basePosition.z);

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;

      gsap.to(targetPosition.current, {
        x: basePosition.x + x * 0.5,
        y: basePosition.y + y * 0.3,
        z: basePosition.z,
        duration: 1.2,
        ease: "power2.out",
      });

      gsap.to(targetRotation.current, {
        x: -y * 0.05,
        y: x * 0.08,
        duration: 1.2,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [camera]);

  useFrame(() => {
    camera.position.lerp(
      new THREE.Vector3(
        targetPosition.current.x,
        targetPosition.current.y,
        targetPosition.current.z
      ),
      0.1
    );

    camera.rotation.x = THREE.MathUtils.lerp(
      camera.rotation.x,
      targetRotation.current.x,
      0.1
    );
    camera.rotation.y = THREE.MathUtils.lerp(
      camera.rotation.y,
      targetRotation.current.y,
      0.1
    );
  });
};
