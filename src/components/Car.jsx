import { useGLTF } from "@react-three/drei";

const MODEL_PATH = "/models/bmw-m4.glb";

// BMW M4 model from a .glb file
function Car() {
  const { scene } = useGLTF(MODEL_PATH);
  return <primitive object={scene} />;
}

// Preload the model before React renders the component.
useGLTF.preload(MODEL_PATH);

export default Car;
