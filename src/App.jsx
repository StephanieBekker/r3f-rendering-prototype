import { useState } from "react";
import CarScene from "./components/CarScene.jsx";
import PaintPicker from "./components/PaintPicker.jsx";
import VersionNav from "./components/VersionNav.jsx";
import paintColors from "./data/paintColors.js";

// ?frameloop=demand gives version B. Any other value gives version A.
const params = new URLSearchParams(window.location.search);
const frameloop = params.get("frameloop") === "demand" ? "demand" : "always";

// The frameloop value with a capital letter, shown in the title
const versionName = frameloop === "demand" ? "Demand" : "Always";

function App() {
  // Paint color as React state, shared by PaintPicker and Car
  const [paint, setPaint] = useState(paintColors[0]);
  return (
    <>
      <header>
        <h1>
          BMW M4 <span className="title-light">Prototype</span>{" "}
          <span className="version-badge">{versionName}</span>
        </h1>
        <VersionNav frameloop={frameloop} />
      </header>
      <main>
        <CarScene frameloop={frameloop} paint={paint} />
        <PaintPicker paint={paint} onChange={setPaint} />
      </main>
    </>
  );
}

export default App;
