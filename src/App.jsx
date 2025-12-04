import { useState } from 'react'
import './App.css'
import PokemonCard from './components/PokemonCard.jsx'

function App() {
  const [pokemon, setPokemon] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState(null)

  // Busca Pokémon por nome completo ou iniciais
  const buscarPokemon = async (nome) => {
    const nomeFormatado = nome?.trim()

    if (!nomeFormatado) {
      setErro('Por favor, digite o nome de um Pokémon.')
      setPokemon(null)
      return
    }

    try {
      setLoading(true)
      setErro(null)

      // 1) Tenta primeiro pelo nome exato
      let response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nomeFormatado.toLowerCase()}`
      )

      // 2) Se não encontrar, tenta pelas iniciais
      if (!response.ok) {
        const listResponse = await fetch(
          'https://pokeapi.co/api/v2/pokemon?limit=1000'
        )

        if (!listResponse.ok) {
          throw new Error('Erro ao buscar lista de Pokémon.')
        }

        const listData = await listResponse.json()

        const pokemonEncontrado = listData.results.find((p) =>
          p.name.toLowerCase().startsWith(nomeFormatado.toLowerCase())
        )

        if (!pokemonEncontrado) {
          throw new Error('Pokémon não encontrado.')
        }

        response = await fetch(pokemonEncontrado.url)

        if (!response.ok) {
          throw new Error('Erro ao buscar dados do Pokémon.')
        }
      }

      const data = await response.json()
      setPokemon(data)
    } catch (err) {
      console.error(err)
      setErro(err.message || 'Erro ao buscar Pokémon.')
      setPokemon(null)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    buscarPokemon(searchTerm)
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="titulo-principal">🔍 Buscador de Pokémon</h1>
        <p className="subtitulo">Encontre seu Pokémon favorito!</p>
      </header>

      <div className="search-section">
        <form onSubmit={handleSubmit} className="search-form">
          <input
            type="text"
            className="search-input"
            placeholder="Digite o nome ou as iniciais (ex.: pika ou pikachu)"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
          <button type="submit" className="search-button" disabled={loading}>
            {loading ? 'Buscando...' : 'Buscar'}
          </button>
        </form>
      </div>

      {erro && (
        <div className="erro-message" role="alert">
          {erro}
        </div>
      )}

      {loading && (
        <div className="loading" aria-live="polite">
          <div className="spinner" />
          <p>Carregando Pokémon...</p>
        </div>
      )}

      {!loading && pokemon && <PokemonCard pokemon={pokemon} />}

      {!pokemon && !loading && !erro && (
        <div className="welcome-message">
          <p>👋 Bem-vindo! Digite o nome de um Pokémon para começar.</p>
        </div>
      )}
    </div>
  )
}

export default App
