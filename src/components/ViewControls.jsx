// One rotate step is 22.5 degrees
const ROTATE_STEP = Math.PI / 8;
// Zoom factor per click
const ZOOM_STEP = 0.8;

// Rotate and zoom buttons, keyboard alternative to dragging in the Canvas (WCAG 2.1.1)
function ViewControls({ controlsRef }) {
  function rotate(angle) {
    const controls = controlsRef.current;
    controls.setAzimuthalAngle(controls.getAzimuthalAngle() + angle);
  }
  // Eases the zoom out like the damped rotation, each frame zooms part of the rest
  function zoom(factor) {
    let rest = Math.log(factor);
    function animate() {
      const part = rest * controlsRef.current.dampingFactor;

      controlsRef.current.dollyIn(Math.exp(part));
      rest -= part;
      if (Math.abs(rest) > 0.001) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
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
