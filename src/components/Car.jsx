import { useGLTF } from "@react-three/drei";

const MODEL_PATH = "/models/bmw-m4.glb";

// The BMW M4 model, loaded from a .glb file
function Car() {
  const { scene } = useGLTF(MODEL_PATH);
  return <primitive object={scene} />;
}

// Start loading the model before the component is rendered
useGLTF.preload(MODEL_PATH);

export default Car;
