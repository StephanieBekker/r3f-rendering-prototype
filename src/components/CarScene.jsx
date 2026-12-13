import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Bounds, OrbitControls } from "@react-three/drei";
import Car from "./Car.jsx";
import StudioEnvironment from "./StudioEnvironment.jsx";

// 3D scene with lights, camera controls and car
// frameloop is the only difference between version A and B.
function CarScene({ frameloop, paintColor }) {
  return (
    <div className="scene">
      <Canvas frameloop={frameloop} camera={{ position: [6, 3, 7], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 8, 5]} intensity={2} />
        <directionalLight position={[-5, 4, -5]} intensity={1} />
        <StudioEnvironment />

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
