import paintColors from "../data/paintColors.js";

// Toggle buttons for paint colors, outside the Canvas
function PaintPicker({ paintColor, onChange }) {
  return (
    <fieldset>
      <legend>Paint color</legend>
      {paintColors.map((color) => (
        <button
          key={color.value}
          type="button"
          aria-pressed={color.value === paintColor}
          onClick={() => onChange(color.value)}
        >
          <span className="swatch" style={{ backgroundColor: color.value }} />
          {color.name}
        </button>
      ))}
    </fieldset>
  );
}

export default PaintPicker;
