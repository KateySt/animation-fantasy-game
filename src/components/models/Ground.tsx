export const Ground = () => {
  return (
    <mesh
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.01, 0]}
      receiveShadow
    >
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial color="#2a4a1a" roughness={0.95} metalness={0.05} />
    </mesh>
  );
};
