import { useRef } from "react";
import { Vector3 } from "three";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";

const hotspotPosition = new Vector3();
const outward = new Vector3();
const toCamera = new Vector3();

// Button on door that follows the door in the Canvas
function DoorHotspot({ label, open, onToggle, carCenter, layerRef }) {
  const groupRef = useRef(null);
  const buttonRef = useRef(null);

  // Hides the button when its door faces away from the camera.
  // Changes the class directly, so React does not re-render each frame.
  useFrame(({ camera }) => {
    groupRef.current.getWorldPosition(hotspotPosition);
    // Only the side axis counts, so the hotspot shows in angled front and rear views.
    outward.set(hotspotPosition.x - carCenter.x, 0, 0);
    toCamera.subVectors(camera.position, hotspotPosition).setY(0);
    const faceAway = outward.dot(toCamera) < 0;

    buttonRef.current?.classList.toggle("faces-away", faceAway);
  });

  return (
    <group ref={groupRef}>
      {/* Html places a DOM button at the door, outside the Canvas text alternative */}
      <Html portal={layerRef} center>
        <button
          ref={buttonRef}
          type="button"
          className="hotspot"
          aria-label={`${open ? "Close" : "Open"} ${label}`}
          onClick={onToggle}
        />
      </Html>
    </group>
  );
}

export default DoorHotspot;
