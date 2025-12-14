import { useFrame } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { Ground } from "./Ground.tsx";
import { GrassTufts } from "./GrassTuft.tsx";
import { StonePath } from "./StonePath.tsx";
import { useCameraController } from "../../hooks/useCameraController.ts";

export const ChibiMage = () => {
  useCameraController();
  const group = useRef<THREE.Group>(null);

  const { scene, animations } = useGLTF("/assets/scene.gltf");
  const { actions, mixer } = useAnimations(animations, scene);

  const curve = useRef(
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(-6, 0.1, -2),
      new THREE.Vector3(-5, 0.1, -2),
      new THREE.Vector3(-3.5, 0.1, -1.2),
      new THREE.Vector3(-2, 0.1, -0.5),
      new THREE.Vector3(0, 0.1, 0.3),
      new THREE.Vector3(2, 0.1, 0.8),
      new THREE.Vector3(3.5, 0.1, 1.5),
      new THREE.Vector3(5, 0.1, 2),
    ])
  );

  const progress = useRef(0);
  const walkAction = useRef<THREE.AnimationAction | null>(null);

  useEffect(() => {
    if (!animations.length) return;

    const walk =
      animations.find((a) => a.name.toLowerCase().includes("walk")) ||
      animations[0];

    const action = actions[walk.name];
    if (action) {
      action.reset().play();
      walkAction.current = action;
    }

    return () => {
      if (action) action.stop();
    };
  }, [animations, actions]);

  useFrame((_, delta) => {
    if (mixer) mixer.update(delta);

    if (!group.current) return;

    progress.current += delta * 0.08;

    if (progress.current >= 1) {
      progress.current = 0;
    }

    const pos = curve.current.getPointAt(progress.current);
    const next = curve.current.getPointAt(Math.min(progress.current + 0.01, 1));

    group.current.position.set(pos.x, pos.y, pos.z);
    group.current.lookAt(next);
  });

  return (
    <>
      <Ground />
      <GrassTufts curve={curve.current} />
      <StonePath curve={curve.current} />
      <group ref={group} scale={1.1}>
        <primitive object={scene} />
      </group>
    </>
  );
};
