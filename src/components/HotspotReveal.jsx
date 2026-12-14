import { useRef } from "react";
import { Quaternion, Vector3 } from "three";
import { useFrame } from "@react-three/fiber";

// Smallest camera change counted as movement
const EPSILON = 1e-4;

//Shows hotspots when start camera move has ended
function HotspotReveal({ layerRef }) {
  const lastPosition = useRef(null);
  const lastRotation = useRef(null);
  const moved = useRef(false);
  const done = useRef(false);

  useFrame(({ camera }) => {
    if (done.current) return;
    if (lastPosition.current === null) {
      lastPosition.current = new Vector3().copy(camera.position);
      lastRotation.current = new Quaternion().copy(camera.quaternion);
      return;
    }
    const still =
      camera.position.distanceTo(lastPosition.current) < EPSILON &&
      camera.quaternion.angleTo(lastRotation.current) < EPSILON;
    if (!still) {
      moved.current = true;
    } else if (moved.current) {
      // Set class directly to skip React re-render
      layerRef.current?.classList.add("is-ready");
      done.current = true;
    }

    lastPosition.current.copy(camera.position);
    lastRotation.current.copy(camera.quaternion);
  });

  return null;
}

export default HotspotReveal;
