import { Fragment, useEffect, useState } from "react";
import { AnimationMixer, Box3, LoopOnce, Timer, Vector3 } from "three";
import { createPortal, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import DoorHotspot from "./DoorHotspot.jsx";

const MODEL_PATH = "/models/bmw-m4.glb";
// Door nodes in the model. Each has a clip and a hotspot node from Blender.
const DOORS = [
  { name: "Driver_Door", label: "driver door" },
  { name: "Passenger_Door", label: "passenger door" },
];

// BMW M4 model from a .glb file
function Car({ paintColor, hotspotLayerRef }) {
  const { scene, nodes, materials, animations } = useGLTF(MODEL_PATH);
  const invalidate = useThree((state) => state.invalidate);
  const [mixer] = useState(() => new AnimationMixer(scene));
  // Timer replaces the deprecated Clock for the door animation.
  const [timer] = useState(() => new Timer());
  const [carCenter] = useState(() =>
    new Box3().setFromObject(scene).getCenter(new Vector3()),
  );
  const [openDoors, setOpenDoors] = useState({});

  // A direct material change does not make R3F draw a frame.
  // invalidate() requests one frame, which version B needs.
  useEffect(() => {
    materials.CarPaint.color.set(paintColor);
    invalidate();
  }, [materials, paintColor, invalidate]);

  // Animation action for door clip from Blender
  function doorAction(name) {
    const clip = animations.find((item) => item.name === `${name}Action`);
    return mixer.clipAction(clip);
  }

  // Plays the door clip forward to open and backward to close.
  function toggleDoor(name) {
    const open = !openDoors[name];
    const action = doorAction(name);
    action.setLoop(LoopOnce, 1);
    action.clampWhenFinished = true;
    action.timeScale = open ? 1 : -1;
    action.paused = false;
    action.play();
    // Without reset() the first frame in version B gets the idle time as delta.
    timer.reset();
    invalidate();
    setOpenDoors({ ...openDoors, [name]: open });
  }

  // Updates the door animation and requests frames while a door moves.
  useFrame(() => {
    timer.update();
    mixer.update(timer.getDelta());
    const moving = DOORS.some((door) => doorAction(door.name).isRunning());
    if (moving) invalidate();
  });

  return (
    <>
      <primitive object={scene} />
      {/* createPortal renders each hotspot inside its door node, so it moves with the door. */}
      {DOORS.map((door) => (
        <Fragment key={door.name}>
          {createPortal(
            <DoorHotspot
              label={door.label}
              open={Boolean(openDoors[door.name])}
              onToggle={() => toggleDoor(door.name)}
              carCenter={carCenter}
              layerRef={hotspotLayerRef}
            />,
            nodes[`${door.name}_Hotspot`],
          )}
        </Fragment>
      ))}
    </>
  );
}

// Preload the model before React renders the component.
useGLTF.preload(MODEL_PATH);

export default Car;
