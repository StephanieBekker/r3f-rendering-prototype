import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  Bounds,
  Environment,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import Car from "./Car.jsx";

// 3D scene with lights, camera controls and car
// frameloop is the only difference between version A and B.
function CarScene({ frameloop, paintColor }) {
  return (
    <div className="scene">
      <Canvas frameloop={frameloop} camera={{ position: [6, 3, 7], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 8, 5]} intensity={2} />
        <directionalLight position={[-5, 4, -5]} intensity={1} />
        {/* Environment map for realistic reflections on glass and paint */}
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
        {/* Suspense waits for the model file to load before React renders the car. */}
        <Suspense fallback={null}>
          {/* Bounds fits the camera to the car on every screen size. */}
          <Bounds fit clip observe margin={1.1}>
            <Car paintColor={paintColor} />
          </Bounds>
        </Suspense>
        {/* Rotate, zoom and pan the camera with mouse or touch. */}
        <OrbitControls makeDefault />
      </Canvas>
    </div>
  );
}

export default CarScene;
