/*import { useEffect, useState } from "react";

const ENDPOINT = "https://pokeapi.co/api/v2/pokemon";

export default function PokemonDetails({ id }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadDetails() {
      try {
        const response = await fetch(`${ENDPOINT}/${id}/`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const result = await response.json();
        if (!ignore) setData(result);
      } catch {
        if (!ignore) setError("Could not load Pokémon details.");
      }
    }

    loadDetails();

    return () => {
      ignore = true;
    };
  }, [id, attempt]);

  function retry() {
    setError("");
    setData (null);
    setAttempt(previous => previous + 1);
  }

  if (error) {
    return (
      <div className="space-y-2">
        <p role="alert" className="text-sm text-red-700">{error}</p>
        <button
          type="button"
          className="rounded-md border border-slate-300 bg-white px-3 py-1 text-sm font-medium hover:bg-slate-100"
          onClick={retry}
        >
          Try again
        </button>
      </div>
    );
  }

  if (!data) {
    return <p role="status" className="text-sm text-slate-600">Loading details…</p>;
  }

   return (
    <dl className="space-y-1 text-sm">
      <div className="flex gap-2"><dt className="font-semibold">Height</dt><dd>{data.height / 10} m</dd></div>
      <div className="flex gap-2"><dt className="font-semibold">Weight</dt><dd>{data.weight / 10} kg</dd></div>
      <div className="flex gap-2"><dt className="font-semibold">Primary type</dt><dd>{data.types[0].type.name}</dd></div>
    </dl>
  );
}*/

import { useEffect, useState } from "react";

const ENDPOINT = "https://pokeapi.co/api/v2/pokemon";
const buttonClass =
  "rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-900 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700";

export default function PokemonDetails({ id }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function loadDetails() {
      try {
        const response = await fetch(`${ENDPOINT}/${id}/`, { cache: "no-store" });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const result = await response.json();
        if (!ignore) setData(result);
      } catch {
        if (!ignore) setError("Could not load Pokémon details.");
      }
    }

    loadDetails();
    return () => {
      ignore = true;
    };
  }, [id, attempt]);

  function retry() {
    setError("");
    setData(null);
    setAttempt((previous) => previous + 1);
  }

  if (error) {
    return (
      <div className="space-y-2">
        <p role="alert" className="text-sm font-medium text-red-700">
          {error}
        </p>
        <button type="button" onClick={retry} className={buttonClass}>
          Try again
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <p role="status" className="text-sm text-stone-600">
        Loading Pokémon details…
      </p>
    );
  }

  return (
    <dl className="grid grid-cols-2 gap-3 rounded-xl border border-stone-200 bg-[#f8f3e8] p-4 text-sm sm:grid-cols-3">
      <div>
        <dt className="font-semibold text-stone-600">Height</dt>
        <dd className="mt-0.5 font-bold text-slate-900">{data.height / 10} m</dd>
      </div>
      <div>
        <dt className="font-semibold text-stone-600">Weight</dt>
        <dd className="mt-0.5 font-bold text-slate-900">{data.weight / 10} kg</dd>
      </div>
      <div>
        <dt className="font-semibold text-stone-600">Primary type</dt>
        <dd className="mt-0.5 font-bold capitalize text-slate-900">
          {data.types[0].type.name}
        </dd>
      </div>
    </dl>
  );
}
