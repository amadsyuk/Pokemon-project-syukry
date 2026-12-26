/*import { Link } from "react-router-dom";

function showTeamHelp() {
  alert("Select the Pokémon you want on your team.");
}

function showRosterHelp() {
  alert("The roster contains the Kanto Pokémon.");
}

export default function Header({ teamCount = 0, maxTeam = 3 }) {
  return (
    <header className="border-b bg-orange-400">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-3xl font-bold text-white">Kanto Field Pokédex</h1>

        <nav aria-label="Primary" className="flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="rounded-md bg-white/90 px-3 py-1 text-sm font-semibold text-slate-900 hover:bg-white"
          >
            Roster
          </Link>
          <Link
            to="/team"
            className="rounded-md bg-white/90 px-3 py-1 text-sm font-semibold text-slate-900 hover:bg-white"
          >
            Team ({teamCount}/{maxTeam})
          </Link>
          <button
            className="rounded-md bg-white/90 px-3 py-1 text-sm font-semibold text-slate-900 hover:bg-white hover"
            type="button"
            onClick={showTeamHelp}
          >
            Team help
          </button>
          <button
            className="rounded-md bg-white/90 px-3 py-1 text-sm font-semibold text-slate-900 hover:bg-white"
            type="button"
            onClick={showRosterHelp}
          >
            Roster help
          </button>
        </nav>
      </div>
    </header>
  );
}*/

import { NavLink } from "react-router-dom";

const linkClass = "px-2 text-sm font-semibold sm:text-base";

export default function Header({ teamCount, theme, onToggleTheme }) {
  return (
    <header className="m-0 w-full max-w-none p-0">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <strong className="text-3xl font-black tracking-tight">Pokedex</strong>

        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-2">
          <NavLink to="/" end className={linkClass}>Field guide</NavLink>
          <NavLink to="/team" className={linkClass}>Team builder ({teamCount}/6)</NavLink>
          <NavLink to="/compare" className={linkClass}>Compare</NavLink>
          <NavLink to="/quiz" className={linkClass}>Quiz</NavLink>
        </nav>

        <button type="button" onClick={onToggleTheme}>
          {theme === "dark" ? "Light" : "Dark"} theme
        </button>
      </div>
    </header>
  );
}

