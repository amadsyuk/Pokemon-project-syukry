import { Link } from "react-router-dom";
import { words } from "./words.js";


function requirement(details) {
  const rule = details[0];
  const parts = [words(rule.trigger.name)];

  for (const [key, value] of Object.entries(rule)) {
    
    if (["trigger", "version_group", "is_default"].includes(key) || value === null || value === "" || value === false) continue;

    const label = key.replaceAll("_", " ");
    if (value === true) {
      parts.push(label);
    } else {
      
      parts.push(label + ": " + words(String(value.name ?? value)));
    }
  }
  return parts.join(", ");
}

// Draws one stage, then draws itself again for each next stage.
export default function Evolution({ node, current }) {
  const parts = node.species.url.split("/");
  const id = Number(parts[parts.length - 2]);

  return (
    <li>
      <Link to={`/pokemon/${id}`} aria-current={id === current ? "page" : undefined}>
        {words(node.species.name)}
      </Link>
      {id === current && " (current)"}
      {node.evolution_details.length > 0 && <small> — {requirement(node.evolution_details)}</small>}
      {node.evolves_to.length > 0 && (
        <ul>
          {node.evolves_to.map((next) => (
            <Evolution key={next.species.name} node={next} current={current} />
          ))}
        </ul>
      )}
    </li>
  );
}
