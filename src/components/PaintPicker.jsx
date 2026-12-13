import paintColors from "../data/paintColors.js";

// Radio group for paint colors, outside the Canvas
function PaintPicker({ paintColor, onChange }) {
  return (
    <fieldset>
      <legend>Paint color</legend>
      {paintColors.map((color) => (
        <label key={color.value}>
          <input
            type="radio"
            name="paint-color"
            value={color.value}
            checked={color.value === paintColor}
            onChange={(event) => onChange(event.target.value)}
          />
          <span className="swatch" style={{ backgroundColor: color.value }} />
          {color.name}
        </label>
      ))}
    </fieldset>
  );
}

export default PaintPicker;
