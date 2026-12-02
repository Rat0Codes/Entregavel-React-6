function StatusBusca({ status, mensagem, onClear }) {
  if (status === 'loading') return <div className="mt-10 rounded-3xl bg-white p-10 text-center shadow-sm"><div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-red-500" /><p className="font-semibold text-slate-600">Buscando dados...</p></div>
  if (status === 'empty') return <div className="mt-10 rounded-3xl border-2 border-dashed border-slate-200 bg-white p-12 text-center"><p className="text-5xl">🔎</p><h2 className="mt-4 text-2xl font-bold">Comece uma nova busca</h2><p className="mt-2 text-slate-500">Digite o nome de um Pokémon no campo acima.</p></div>
  if (status !== 'error') return null
  const naoEncontrado = mensagem === 'not-found'
  return <div className="mt-10 rounded-3xl bg-coral/15 p-10 text-center"><p className="text-5xl">{naoEncontrado ? '🫥' : '😕'}</p><h2 className="mt-4 text-2xl font-bold">{naoEncontrado ? 'Pokémon não encontrado' : 'Não foi possível buscar'}</h2><p className="mx-auto mt-2 max-w-md text-slate-600">{naoEncontrado ? 'Confira a escrita e tente procurar outro Pokémon.' : 'Verifique sua conexão com a internet e tente novamente.'}</p><button onClick={onClear} className="mt-6 rounded-full bg-ink px-5 py-3 font-bold text-white hover:bg-slate-700">Limpar busca</button></div>
}

export default StatusBusca
