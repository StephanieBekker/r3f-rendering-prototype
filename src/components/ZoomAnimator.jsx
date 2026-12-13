import { useFrame, useThree } from "@react-three/fiber";

// Eases the zoom over several frames, with the same damping as rotation
function ZoomAnimator({ zoomRef }) {
  const controls = useThree((state) => state.controls);

  // useFrame runs before each frame R3F draws and stops on unmount.
  useFrame((state) => {
    const rest = zoomRef.current;
    if (!controls || Math.abs(rest) < 0.001) return;
    const part = rest * controls.dampingFactor;

    controls.dollyIn(Math.exp(part));
    zoomRef.current = rest - part;

    // Request the next frame until the zoom is done (version B)
    state.invalidate();
  });
  return null;
}

export default ZoomAnimator;
