//export default function Footer() {
//  return <footer className="border-t bg-white">
//    <p className="mx-auto max-w-5xl px-4 py-4 text-sm text-slate-700 bg-orange-400">
//    Built in CodingBN
//    </p>
//    </footer>;
//}

export default function Footer() {
  return (
    <footer className="m-0 w-full max-w-none border-t border-stone-200 bg-[#fffdf8] p-0">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-5 text-sm text-stone-600 sm:px-6">
        <p>Kanto Pokédex · CodingBN</p>
        <p>
          Data and artwork from{" "}
          <a
            className="font-semibold text-slate-800 underline underline-offset-4"
            href="https://pokeapi.co/"
            target="_blank"
            rel="noreferrer"
          >
            PokéAPI
          </a>
        </p>
      </div>
    </footer>
  );
}
