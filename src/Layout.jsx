import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { useTeam } from "./team.jsx";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

function initialTheme() {
  try {
    const saved = localStorage.getItem("pokedex.theme");
    if (saved) return saved;
  } catch { /* storage blocked */ }
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export default function Layout() {
  const { team } = useTeam();
  const [theme, setTheme] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("pokedex.theme", next); } catch { /* storage blocked */ }
  }

  return (
    <>
      <button className="skip" onClick={() => document.getElementById("main").focus()}>
        Skip to content
      </button>
      <Header teamCount={team.length} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main" tabIndex="-1"><Outlet /></main>
      <Footer />
    </>
  );
}
