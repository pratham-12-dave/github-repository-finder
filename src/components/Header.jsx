
import { Moon, Sun } from "lucide-react";
import { useApp } from "../context/AppContext";

function Header() {
  const { darkMode, setDarkMode } = useApp();

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">◉</span>
          <span>RepoFinder</span>
        </div>

        <nav>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://docs.github.com/en/rest"
            target="_blank"
            rel="noreferrer"
          >
            API
          </a>

          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
            <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
