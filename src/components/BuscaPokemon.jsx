function BuscaPokemon({ value, onChange, onSubmit, onClear }) {
  return <form onSubmit={onSubmit} className="flex flex-col gap-3 rounded-3xl bg-ink p-4 shadow-xl sm:flex-row"><label htmlFor="pokemon" className="sr-only">Nome do Pokémon</label><input id="pokemon" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Ex: charizard" className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/10 px-5 py-3.5 text-white outline-none placeholder:text-slate-500 focus:border-yellow" /><button type="submit" className="rounded-2xl bg-yellow px-6 py-3.5 font-bold text-ink hover:bg-amber-300">Buscar Pokémon</button><button type="button" onClick={onClear} className="rounded-2xl border border-white/10 px-5 py-3.5 font-semibold text-slate-300 hover:bg-white/10">Limpar</button></form>
}

export default BuscaPokemon
