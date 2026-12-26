/*import { useState } from "react";


const fieldClass =
  "block w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 aria-invalid:border-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700";
const labelClass = "block text-sm font-medium text-slate-700";
const errorClass = "text-sm text-red-700";
const primaryButtonClass =
  "rounded-md bg-emerald-700 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700";
const secondaryButtonClass =
  "rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700";

export default function TrainersNote({ roster, notes, setNotes }) {
  const [pokemonId, setPokemonId] = useState("");
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [errors, setErrors] = useState({});

  const [editingId, setEditingId] = useState(null); 
  const [confirmId, setConfirmId] = useState(null); 
  const [filterId, setFilterId] = useState("All");

  const trimmedText = text.trim();

  function resetForm() {
    setPokemonId("");
    setTitle("");
    setText("");
    setErrors({});
    setEditingId(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    const newErrors = {};

    if (pokemonId === "") newErrors.pokemon = "Choose a Pokémon.";

    if (cleanTitle.length < 3 || cleanTitle.length > 30) {
      newErrors.title = "Title must be 3–30 characters.";
    } else if (
      notes.some(
        n =>
          n.id !== editingId &&
          n.pokemonId === Number(pokemonId) &&
          n.title.toLowerCase() === cleanTitle.toLowerCase()
      )
    ) {
      newErrors.title = "This Pokémon already has a note with that title.";
    }

    if (trimmedText.length < 5 || trimmedText.length > 80) {
      newErrors.text = "Note must be 5–80 characters.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return; 

    const note = {
      id: editingId ?? Date.now(),
      pokemonId: Number(pokemonId),
      title: cleanTitle,
      text: trimmedText,
    };

    setNotes(
      editingId === null ? [note, ...notes] : notes.map(n => (n.id === editingId ? note : n))
    );
    resetForm();
  }

  function startEdit(note) {
    setPokemonId(String(note.pokemonId));
    setTitle(note.title);
    setText(note.text);
    setErrors({});
    setEditingId(note.id);
    setConfirmId(null);
  }

  function deleteNote(id) {
    setNotes(notes.filter(n => n.id !== id));
    if (editingId === id) resetForm();
    setConfirmId(null);
  }

  const visibleNotes =
    filterId === "All" ? notes : notes.filter(n => n.pokemonId === Number(filterId));

  return (
    <div className="space-y-6">
      <form
        className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
        onSubmit={handleSubmit}
      >
        <div className="space-y-1">
          <label htmlFor="note-pokemon" className={labelClass}>Pokémon</label>
          <select
            id="note-pokemon"
            className={fieldClass}
            value={pokemonId}
            onChange={e => setPokemonId(e.target.value)}
            aria-invalid={Boolean(errors.pokemon)}
            aria-describedby={errors.pokemon ? "pokemon-error" : undefined}
          >
            <option value="">Choose a Pokémon</option>
            {roster.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          {errors.pokemon && (
            <p id="pokemon-error" role="alert" className={errorClass}>{errors.pokemon}</p>
          )}
        </div>

        <div className="space-y-1">
          <label htmlFor="note-title" className={labelClass}>Title</label>
          <input
            id="note-title"
            className={fieldClass}
            value={title}
            onChange={e => setTitle(e.target.value)}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "title-error" : undefined}
          />
          {errors.title && (
            <p id="title-error" role="alert" className={errorClass}>{errors.title}</p>
          )}
        </div>

        <div className="space-y-1">
          <label htmlFor="note-text" className={labelClass}>Note</label>
          <textarea
            id="note-text"
            rows={3}
            className={`${fieldClass} resize-y`}
            value={text}
            onChange={e => setText(e.target.value)}
            aria-invalid={Boolean(errors.text)}
            aria-describedby={errors.text ? "text-error note-count" : "note-count"}
          />
          {errors.text && (
            <p id="text-error" role="alert" className={errorClass}>{errors.text}</p>
          )}
          <p id="note-count" className="text-sm text-slate-600">
            {trimmedText.length} / 80 characters
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="submit" className={primaryButtonClass}>
            {editingId === null ? "Add note" : "Save changes"}
          </button>
          {editingId !== null && (
            <button type="button" className={secondaryButtonClass} onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        <div className="space-y-1 sm:max-w-xs">
          <label htmlFor="note-filter" className={labelClass}>Filter notes</label>
          <select
            id="note-filter"
            className={fieldClass}
            value={filterId}
            onChange={e => setFilterId(e.target.value)}
          >
            <option value="All">All Pokémon</option>
            {roster.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        <p role="status" className="font-semibold">
          Showing {visibleNotes.length} of {notes.length} notes
        </p>

        {notes.length === 0 && <p className="text-slate-700">No notes yet.</p>}

        {notes.length > 0 && visibleNotes.length === 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-slate-700">No notes for this Pokémon.</p>
            <button type="button" className={secondaryButtonClass} onClick={() => setFilterId("All")}>
              Show all notes
            </button>
          </div>
        )}

        <ul className="space-y-3">
          {visibleNotes.map(note => (
            <li key={note.id} className="rounded-md border border-emerald-200 bg-emerald-50 p-3 text-emerald-950">
              <p className="text-sm font-semibold">
                {roster.find((p) => p.id === note.pokemonId)?.name ?? `Pokémon #${note.pokemonId}`}
              </p>
              <h4 className="font-bold">{note.title}</h4>
              <p className="whitespace-pre-wrap break-words">{note.text}</p>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                {confirmId === note.id ? (
                  <>
                    <span className="text-sm font-medium">Delete this note?</span>
                    <button type="button" className={secondaryButtonClass} onClick={() => setConfirmId(null)}>
                      Keep note
                    </button>
                    <button type="button" className={secondaryButtonClass} onClick={() => deleteNote(note.id)}>
                      Delete note
                    </button>
                  </>
                ) : (
                  <>
                    <button type="button" className={secondaryButtonClass} onClick={() => startEdit(note)}>
                      Edit
                    </button>
                    <button type="button" className={secondaryButtonClass} onClick={() => setConfirmId(note.id)}>
                      Delete
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}*/

import { useEffect, useState } from "react";

const NOTE_KEY = "pokedex-note-v1";
const secondaryButtonClass =
  "rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700";
const fieldClass =
  "block w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-slate-900 aria-invalid:border-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700";

export default function TrainerNote() {
  const [draft, setDraft] = useState("");
  const [savedNote, setSavedNote] = useState(() => {
    try {
      return localStorage.getItem(NOTE_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem(NOTE_KEY, savedNote);
    } catch {
      // The note still works in memory when browser storage is unavailable.
    }
  }, [savedNote]);

  const trimmedDraft = draft.trim();

  function handleSubmit(event) {
    event.preventDefault();

    if (trimmedDraft.length < 5) {
      setError("Enter at least 5 characters.");
      return;
    }

    if (trimmedDraft.length > 80) {
      setError("Use 80 characters or fewer.");
      return;
    }

    setSavedNote(trimmedDraft);
    setDraft("");
    setError("");
  }

  function editSavedNote() {
    setDraft(savedNote);
    setError("");
  }

  function cancelEdit() {
    setDraft("");
    setError("");
  }

  return (
    <div className="space-y-4 rounded-2xl border border-stone-200 bg-[#fffdf8] p-5 shadow-sm">
      <form className="space-y-3" onSubmit={handleSubmit}>
        <div className="space-y-1.5">
          <label
            htmlFor="trainer-note"
            className="block text-sm font-semibold text-stone-700"
          >
            Trainer note draft
          </label>
          <textarea
            id="trainer-note"
            rows={3}
            className={`${fieldClass} resize-y`}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "note-error note-count" : "note-count"}
          />
          {error && (
            <p id="note-error" role="alert" className="text-sm font-medium text-red-700">
              {error}
            </p>
          )}
          <p id="note-count" className="text-sm text-stone-600">
            {trimmedDraft.length} / 80 characters
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="submit"
            className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
          >
            Save note
          </button>
          {(savedNote || draft || error) && (
            <button type="button" className={secondaryButtonClass} onClick={cancelEdit}>
              Cancel edit
            </button>
          )}
        </div>
      </form>

      <p
        role="status"
        className="wrap-anywhere whitespace-pre-wrap rounded-xl border border-red-100 bg-[#fff8f3] p-3 text-sm text-slate-900"
      >
        <strong>Saved note:</strong> {savedNote || "None yet"}
      </p>

      {savedNote && (
        <button type="button" className={secondaryButtonClass} onClick={editSavedNote}>
          Edit saved note
        </button>
      )}
    </div>
  );
}
