import CarScene from "./components/CarScene.jsx";
import VersionNav from "./components/VersionNav.jsx";

// ?frameloop=demand gives version B. Any other value gives version A.
const params = new URLSearchParams(window.location.search);
const frameloop = params.get("frameloop") === "demand" ? "demand" : "always";

function App() {
  return (
    <>
      <header>
        <h1>BMW M4 prototype: {frameloop}</h1>
        <VersionNav frameloop={frameloop} />
      </header>
      <main>
        <CarScene frameloop={frameloop} />
      </main>
    </>
  );
}

export default App;
