import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { Bounds, OrbitControls } from "@react-three/drei";
import Car from "./Car.jsx";
import StudioEnvironment from "./StudioEnvironment.jsx";
import ViewControls from "./ViewControls.jsx";
import ZoomAnimator from "./ZoomAnimator.jsx";

// 3D scene with lights, camera controls and car
// frameloop is the only difference between version A and B.
function CarScene({ frameloop, paintColor }) {
  // Gives ViewControls access to OrbitControls inside the Canvas.
  const controlsRef = useRef(null);
  // Remaining zoom shared by ViewControls and ZoomAnimator
  const zoomRef = useRef(0);
  // DOM layer for door hotspots, outside the Canvas text alternative
  const hotspotLayerRef = useRef(null);
  return (
    <>
      {/* Text alternative for the Canvas (WCAG 1.1.1) */}
      <div className="scene">
        {/* Text alternative for the Canvas (WCAG 1.1.1) */}
        <div
          className="scene-canvas"
          role="img"
          aria-label="3D model of BMW M4"
        >
          <Canvas
            frameloop={frameloop}
            camera={{ position: [6, 3, 7], fov: 45 }}
          >
            <ambientLight intensity={0.6} />
            <directionalLight position={[5, 8, 5]} intensity={2} />
            <directionalLight position={[-5, 4, -5]} intensity={1} />
            <StudioEnvironment />

            {/* Suspense waits for the model file to load before React renders the car. */}
            <Suspense fallback={null}>
              {/* Bounds fits the camera to the car on every screen size. */}
              <Bounds fit clip observe margin={1.1}>
                <Car
                  paintColor={paintColor}
                  hotspotLayerRef={hotspotLayerRef}
                />
              </Bounds>
            </Suspense>
            {/* Rotate, zoom and pan the camera with mouse or touch. */}
            <OrbitControls ref={controlsRef} makeDefault />
            <ZoomAnimator zoomRef={zoomRef} />
          </Canvas>
        </div>
        <div ref={hotspotLayerRef} className="hotspot-layer" />
      </div>
      <ViewControls controlsRef={controlsRef} zoomRef={zoomRef} />
    </>
  );
}

export default CarScene;
