import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ChibiMage } from "../models/ChibiMage.tsx";
import FantasyFrame from "../frame/FantasyFrame.tsx";

const ModelSection = () => {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center">
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 2.5, 5], fov: 45 }} shadows>
          <ambientLight intensity={0.5} />
          <directionalLight
            position={[5, 8, 5]}
            intensity={1.2}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-far={50}
            shadow-camera-left={-10}
            shadow-camera-right={10}
            shadow-camera-top={10}
            shadow-camera-bottom={-10}
          />
          <hemisphereLight args={["#3a5a2a", 0.4]} />
          <Suspense fallback={null}>
            <ChibiMage />
          </Suspense>
        </Canvas>
      </div>

      <FantasyFrame />
    </section>
  );
};

export default ModelSection;
