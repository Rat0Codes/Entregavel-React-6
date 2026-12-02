import { useEffect, useState } from 'react'
import BuscaPokemon from './components/BuscaPokemon'
import PokemonCard from './components/PokemonCard'
import StatusBusca from './components/StatusBusca'

function App() {
  const [busca, setBusca] = useState('pikachu')
  const [pokemon, setPokemon] = useState(null)
  const [status, setStatus] = useState('loading')
  const [mensagemErro, setMensagemErro] = useState('')

  // Função assíncrona usada pelo useEffect para buscar os dados.
  async function buscarPokemon(nome) {
    setStatus('loading')
    setMensagemErro('')
    try {
      const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase().trim()}`)
      if (!resposta.ok) throw new Error(resposta.status === 404 ? 'not-found' : 'connection')
      const dados = await resposta.json()
      setPokemon(dados)
      setStatus('success')
    } catch (erro) {
      setPokemon(null)
      setMensagemErro(erro.message)
      setStatus('error')
    }
  }

  useEffect(() => {
    buscarPokemon('pikachu')
  }, [])

  function pesquisar(event) {
    event.preventDefault()
    if (busca.trim() !== '') buscarPokemon(busca)
  }

  function limparBusca() {
    setBusca('')
    setPokemon(null)
    setMensagemErro('')
    setStatus('empty')
  }

  return <main className="min-h-screen px-5 py-10 sm:py-16"><div className="mx-auto max-w-5xl">
    <header className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div><p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-red-500">Entregável 06 · React API</p><h1 className="text-5xl font-black tracking-tight sm:text-7xl">Poké<span className="text-red-500">busca.</span></h1><p className="mt-4 max-w-xl text-lg text-slate-500">Digite o nome de um Pokémon e descubra seus dados usando a PokeAPI.</p></div><div className="grid h-16 w-16 place-items-center rounded-2xl bg-yellow text-3xl shadow-lg">⚡</div></header>
    <BuscaPokemon value={busca} onChange={setBusca} onSubmit={pesquisar} onClear={limparBusca} />
    <StatusBusca status={status} mensagem={mensagemErro} onClear={limparBusca} />
    {status === 'success' && pokemon && <PokemonCard pokemon={pokemon} />}
    <footer className="mt-12 border-t border-slate-200 pt-5 text-sm text-slate-400">Dados fornecidos pela PokeAPI · useEffect + async/await</footer>
  </div></main>
}

export default App
