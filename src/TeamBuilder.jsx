import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useTeam } from "./team.jsx";
import { TYPES } from "./query.js";
import { averageStats, averageTotal, coveredTypes, sharedWeaknesses } from "./teamStats.js";
import { words } from "./words.js";
import sample from "./sample.json";

const STATS = ["HP", "Attack", "Defense", "Special attack", "Special defense", "Speed"];

export default function TeamBuilder() {
  const { team, toggle, clear } = useTeam();
  const picker = useRef(null);

  useEffect(() => {
    document.title = "Team builder | Pokédex";
  }, []);

  
  const covered = coveredTypes(team);
  const uncovered = TYPES.filter((type) => !covered.includes(type));
  const shared = sharedWeaknesses(team);
  const averages = averageStats(team);

  function goToPicker() {
    picker.current.scrollIntoView();
    picker.current.focus();
  }

  function clearTeam() {
    if (window.confirm("Remove every Pokémon from your team?")) {
      clear();
    }
  }

  return (
    <>
      <h1>Team builder</h1>
      <div className="team-layout">
      <div className="team-side">
      <ul className="team-slots">
        {[0, 1, 2, 3, 4, 5].map((slot) => {
          const p = team[slot];
          return (
            <li key={slot} className="card">
              {p ? (
                <>
                  <img src={p.art} alt="" />
                  <h2><Link to={`/pokemon/${p.id}`}>{words(p.name)}</Link></h2>
                  <p>{p.types.join(" / ")}</p>
                  <button onClick={() => toggle(p)}>Remove {words(p.name)}</button>
                </>
              ) : (
                <button onClick={goToPicker}>Empty slot {slot + 1}: choose a Pokémon</button>
              )}
            </li>
          );
        })}
      </ul>
      <button disabled={team.length === 0} onClick={clearTeam}>Clear team</button>
      </div>

      <div className="team-info">
      <section>
      <h2>Team summary</h2>
      <p role="status">
        {team.length} of 6 members. Average base stat total: {averageTotal(team)}.
        Coverage: {covered.length} of 18. Shared weaknesses: {shared.length}.
      </p>
      <p><strong>Covered:</strong> {covered.join(", ") || "none"}</p>
      <p><strong>Not covered:</strong> {uncovered.join(", ") || "none"}</p>
      <p><strong>Shared weaknesses:</strong> {shared.join(", ") || "none"}</p>

      </section>

      <section>
      <h2>Average stats</h2>
      <ul>
        {STATS.map((name, i) => (
          <li key={name}>{name}: {averages[i]}</li>
        ))}
      </ul>

      </section>

      <section>
      <h2 ref={picker} tabIndex="-1">Pick a Pokémon</h2>
      <p>These come from your 25-Pokémon sample. Add any others from the Field guide.</p>
      <div className="controls">
        {sample.map((p) => {
          const onTeam = team.some((member) => member.id === p.id);
          return (
            <button
              key={p.id}
              aria-pressed={onTeam}
              disabled={!onTeam && team.length >= 6}
              onClick={() => toggle(p)}
            >
              {onTeam ? "✓ " : "+ "}{words(p.name)}
            </button>
          );
        })}
      </div>
      </section>
      </div>
      </div>
    </>
  );
}
