import { useEffect, useState } from "react";
import { words } from "./words.js";
import sample from "./sample.json";

const BEST_KEY = "pokedex.quiz.best.v1";

const shuffle = (list) => [...list].sort(() => Math.random() - 0.5);


function makeRounds() {
  return shuffle(sample).slice(0, 8).map((answer) => {
    const wrong = shuffle(sample.filter((p) => p.id !== answer.id)).slice(0, 3);
    return { answer, choices: shuffle([answer, ...wrong]) };
  });
}

function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

export default function Quiz() {
  const [rounds, setRounds] = useState(makeRounds);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [done, setDone] = useState(false);
  const [best, setBest] = useState(loadBest);

  const { answer, choices } = rounds[index];
  const answered = picked !== null;

  useEffect(() => {
    document.title = "Quiz | Pokédex";
  }, []);

  function choose(pokemon) {
    if (answered || done) return;
    setPicked(pokemon.id);
    if (pokemon.id === answer.id) {
      setScore(score + 1);
      setStreak(streak + 1);
      setBestStreak(Math.max(bestStreak, streak + 1));
    } else {
      setStreak(0);
    }
  }

  function next() {
    if (index < rounds.length - 1) {
      setIndex(index + 1);
      setPicked(null);
      return;
    }
    setDone(true);
    const newBest = Math.max(best, score);
    setBest(newBest);
    try { localStorage.setItem(BEST_KEY, newBest); } catch { /* storage blocked */ }
  }

  function playAgain() {
    setRounds(makeRounds());
    setIndex(0);
    setPicked(null);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setDone(false);
  }

 
  useEffect(() => {
    function onKey(event) {
      if (event.repeat || done || event.target.closest("header")) return;
      const choice = choices[Number(event.key) - 1];
      if (choice) choose(choice);
      if (event.key === "Enter" && answered) {
        event.preventDefault();
        next();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (done) {
    return (
      <div className="quiz">
        <h1>Quiz results</h1>
        <div className="results-panel">
          <div className="results-card">
            <p className="results-score">
              Score
              <strong>{score} of {rounds.length}</strong>
            </p>
            <dl>
              <div><dt>Accuracy</dt><dd>{Math.round((score / rounds.length) * 100)}%</dd></div>
              <div><dt>Best streak</dt><dd>{bestStreak}</dd></div>
              <div><dt>Best score</dt><dd>{best}</dd></div>
            </dl>
            <button onClick={playAgain}>Play again</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz">
      <h1>Who’s that Pokémon?</h1>
      <p>Round {index + 1} of {rounds.length}</p>

      
      <div className="progress" aria-hidden="true">
        {rounds.map((round, i) => (
          <span key={round.answer.id} className={i <= index ? "done" : ""} />
        ))}
      </div>

      <div className="flash-card">
        <div className="flash-picture">
          <img
            src={answer.art}
            alt={answered ? words(answer.name) : "Silhouette of a mystery Pokémon"}
            className={answered ? "" : "silhouette"}
          />
        </div>

        <div className="flash-answers">
          {choices.map((p, i) => (
            <button key={p.id} className="name" disabled={answered} onClick={() => choose(p)}>
              {i + 1}. {words(p.name)}
              {answered && p.id === answer.id && " ✓ correct answer"}
              {picked === p.id && p.id !== answer.id && " ✗ your answer"}
            </button>
          ))}
        </div>

        <div className="flash-feedback">
          <p role="status">
            {answered && (picked === answer.id ? "Correct!" : `Not quite. It’s ${words(answer.name)}.`)}
          </p>
          {answered && (
            <button onClick={next}>{index === rounds.length - 1 ? "See results" : "Next"} (Enter)</button>
          )}
        </div>
      </div>

      <div className="flash-scores">
        <span>Score: {score}</span>
        <span>Streak: {streak}</span>
        <span>Best streak: {bestStreak}</span>
      </div>
      <p>Press 1–4 to answer, then Enter to continue.</p>
    </div>
  );
}
