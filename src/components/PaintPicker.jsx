import paintColors from "../data/paintColors.js";

const FINISHES = ["Solid", "Metallic"];

// Radio group for paint colors, grouped by finish, beside the 3D scene
function PaintPicker({ paint, onChange }) {
  return (
    <fieldset className="paint-picker">
      <legend>Paint color</legend>
      <p className="paint-name">{paint.name}</p>
      {/* All inputs share one name, so Solid and Metallic form one radio group. */}
      {FINISHES.map((finish) => (
        <fieldset key={finish} className="finish-group">
          <legend>{finish}</legend>
          {paintColors
            .filter((color) => color.finish === finish)
            .map((color) => (
              <input
                key={color.value}
                type="radio"
                name="paint-color"
                value={color.value}
                aria-label={color.name}
                title={color.name}
                checked={color === paint}
                onChange={() => onChange(color)}
                style={{ backgroundColor: color.value }}
              />
            ))}
        </fieldset>
      ))}
    </fieldset>
  );
}

export default PaintPicker;
