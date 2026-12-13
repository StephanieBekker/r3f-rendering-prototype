import { invalidate } from "@react-three/fiber";
// One rotate step is 22.5 degrees
const ROTATE_STEP = Math.PI / 8;
// Zoom factor per click
const ZOOM_STEP = 0.8;

// Rotate and zoom buttons, keyboard alternative to dragging in the Canvas (WCAG 2.1.1)
function ViewControls({ controlsRef, zoomRef }) {
  function rotate(angle) {
    const controls = controlsRef.current;
    controls.setAzimuthalAngle(controls.getAzimuthalAngle() + angle);
  }
  // ZoomAnimator eases the zoom inside the Canvas.
  // invalidate() starts the frames in version B.
  function zoom(factor) {
    zoomRef.current += Math.log(factor);
    invalidate();
  }
  return (
    <div className="view-controls" role="group" aria-label="View">
      <button
        type="button"
        aria-label="Rotate left"
        onClick={() => rotate(-ROTATE_STEP)}
      >
        ↺
      </button>
      <button
        type="button"
        aria-label="Rotate right"
        onClick={() => rotate(ROTATE_STEP)}
      >
        ↻
      </button>
      <button
        type="button"
        aria-label="Zoom in"
        onClick={() => zoom(ZOOM_STEP)}
      >
        ＋
      </button>
      <button
        type="button"
        aria-label="Zoom out"
        onClick={() => zoom(1 / ZOOM_STEP)}
      >
        －
      </button>
    </div>
  );
}

export default ViewControls;
