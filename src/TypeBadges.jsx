/*const badgeColors = {
  Grass: "bg-emerald-100 text-emerald-900",
  Fire: "bg-orange-100 text-orange-900",
  Water: "bg-sky-100 text-sky-900",
  Rock: "bg-gray-100 text-gray-900",
  Electric: "bg-yellow-100 text-yellow-900",
  Normal: "bg-amber-100 text-amber-900",
  Psychic: "bg-pink-100 text-pink-900",
};

const defaultBadge = "bg-slate-200 text-slate-800";

// "Grass / Psychic" becomes two badges; "Fire" becomes one
export default function TypeBadges({ type }) {
  return (
    <span className="inline-flex flex-wrap gap-2">
      {type.split(" / ").map((t) => (
        <span
          key={t}
          className={`inline-block rounded-full px-2 py-1 text-xs font-medium ${badgeColors[t] ?? defaultBadge}`}
        >
          {t}
        </span>
      ))}
    </span>
  );
}*/

const typeStyles = {
  Bug: "border-lime-200 bg-lime-100 text-lime-900",
  Electric: "border-amber-200 bg-amber-100 text-amber-950",
  Fire: "border-orange-200 bg-orange-100 text-orange-900",
  Flying: "border-indigo-200 bg-indigo-50 text-indigo-900",
  Grass: "border-emerald-200 bg-emerald-100 text-emerald-900",
  Normal: "border-stone-200 bg-stone-100 text-stone-800",
  Water: "border-sky-200 bg-sky-100 text-sky-900",
};

export default function TypeBadges({ type }) {
  const types = type.split(" / ");

  return (
    <div className="flex flex-wrap gap-1.5">
      {types.map((name) => (
        <span
          key={name}
          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
            typeStyles[name] ?? "border-stone-200 bg-stone-100 text-stone-800"
          }`}
        >
          {name}
        </span>
      ))}
    </div>
  );
}
