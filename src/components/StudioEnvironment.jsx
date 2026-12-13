import { memo } from "react";
import { Environment, Lightformer } from "@react-three/drei";

// Environment map for realistic reflections on glass and paint
// memo: no re-render on paint, so the cube map is not redrawn
function StudioEnvironment() {
  return (
    <Environment resolution={256}>
      <Lightformer
        form="rect"
        intensity={2}
        position={[0, 5, 0]}
        rotation-x={Math.PI / 2}
        scale={[10, 10, 1]}
      />
      <Lightformer
        form="rect"
        intensity={1}
        position={[-6, 2, 0]}
        rotation-y={Math.PI / 2}
        scale={[10, 3, 1]}
      />
      <Lightformer
        form="rect"
        intensity={1}
        position={[6, 2, 0]}
        rotation-y={-Math.PI / 2}
        scale={[10, 3, 1]}
      />
    </Environment>
  );
}

export default memo(StudioEnvironment);
