import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

const MODEL_PATH = "/models/bmw-m4.glb";

// BMW M4 model from a .glb file
function Car({ paintColor }) {
  const { scene, materials } = useGLTF(MODEL_PATH);
  const invalidate = useThree((state) => state.invalidate);

  // A direct material change does not make R3F draw a frame.
  // invalidate() requests one frame, which version B needs.
  useEffect(() => {
    materials.CarPaint.color.set(paintColor);
    invalidate();
  }, [materials, paintColor, invalidate]);

  return <primitive object={scene} />;
}

// Preload the model before React renders the component.
useGLTF.preload(MODEL_PATH);

export default Car;
