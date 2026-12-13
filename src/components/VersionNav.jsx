// Links to version A and B. A link reloads the page, so each version starts fresh.
function VersionNav({ frameloop }) {
  return (
    <nav aria-label="Rendering versions">
      <ul>
        <li>
          <a
            href="?frameloop=always"
            aria-current={frameloop === "always" ? "page" : undefined}
          >
            A: Continuous rendering
          </a>
        </li>
        <li>
          <a
            href="?frameloop=demand"
            aria-current={frameloop === "demand" ? "page" : undefined}
          >
            B: On-demand rendering
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default VersionNav;
