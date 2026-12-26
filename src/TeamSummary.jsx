/*const buttonClass =
  "rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium enabled:hover:bg-slate-100 disabled:opacity-50"

export default function TeamSummary({
  members,
  captainId,
  pending,
  maxTeam,
  onRemove,
  onClear,
  onMakeCaptain,
  onReplace,
  onCancel,
}) {
  const choosing = pending !== null

  return (
    <section aria-label="Your team" className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-lg font-bold">Your team</h3>
      <p role="status" className="text-sm">Team count: {members.length} / {maxTeam}</p>
      {members.length === 0 && <p className="text-sm text-slate-700">Your team is empty.</p>}

      {members.length > 0 && (
        <ul className="space-y-2">
          {members.map(pokemon => (
            <li key={pokemon.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-slate-200 p-2 shadow">
              <span className="font-medium">
                {pokemon.name}
                {pokemon.id === captainId && (
                  <span className="ml-2 rounded-full bg-amber-200 px-2 py-1 text-xs font-bold text-amber-900">
                    Captain
                  </span>
                )}
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className={buttonClass}
                  disabled={choosing || pokemon.id === captainId}
                  onClick={() => onMakeCaptain(pokemon.id)}
                >
                  Make captain
                </button>
                <button
                  type="button"
                  className={buttonClass}
                  disabled={choosing}
                  onClick={() => onRemove(pokemon.id)}
                >
                  Remove {pokemon.name}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {choosing && (
        <div role="group" aria-label="Replace a team member" className="space-y-2 rounded-md border border-amber-300 bg-amber-50 p-3">
          <p className="text-sm font-medium">Team is full. Waiting to join: {pending.name}</p>
          <p className="text-sm">Choose who {pending.name} replaces:</p>
          <div className="flex flex-wrap gap-2">
            {members.map(pokemon => (
              <button key={pokemon.id} type="button" className={buttonClass} onClick={() => onReplace(pokemon.id)}>
                Replace {pokemon.name}
              </button>
            ))}
          </div>
          <button type="button" className={buttonClass} onClick={onCancel}>
            Cancel
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={onClear}
        disabled={members.length === 0 || choosing}
        className={buttonClass}
      >
        Clear team
      </button>
    </section>
  )
}*/

const secondaryButtonClass =
  "rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:cursor-not-allowed disabled:opacity-40";

export default function TeamSummary({ members, onRemove, onClear }) {
  return (
    <section
      aria-label="Your team"
      className="rounded-2xl border border-stone-200 bg-[#fffdf8] p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Your team</h2>
          <p role="status" className="text-sm text-stone-600">
            Team count: {members.length}
          </p>
        </div>
        <button
          type="button"
          onClick={onClear}
          disabled={members.length === 0}
          className={secondaryButtonClass}
        >
          Clear team
        </button>
      </div>

      {members.length === 0 ? (
        <p className="mt-3 text-sm text-stone-600">
          Your team is empty. Add a Pokémon from the roster.
        </p>
      ) : (
        <ul className="mt-4 flex flex-wrap gap-2">
          {members.map((pokemon) => (
            <li
              key={pokemon.id}
              className="flex items-center gap-2 rounded-full border border-stone-200 bg-white py-1 pl-3 pr-1 text-sm"
            >
              <span className="font-semibold text-slate-900">{pokemon.name}</span>
              <button
                type="button"
                aria-label={`Remove ${pokemon.name} from team`}
                onClick={() => onRemove(pokemon.id)}
                className="rounded-full px-2.5 py-1 text-xs font-semibold text-stone-600 hover:bg-stone-100 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
