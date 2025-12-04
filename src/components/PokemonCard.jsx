import './PokemonCard.css'

function PokemonCard({ pokemon }) {
  if (!pokemon) return null

  const tipos = pokemon.types?.map((tipo) => tipo.type.name) ?? []
  const habilidades = pokemon.abilities?.map((ab) => ab.ability.name) ?? []

  const pesoKg = pokemon.weight ? pokemon.weight / 10 : null
  const alturaM = pokemon.height ? pokemon.height / 10 : null

  const officialArtwork =
    pokemon.sprites?.other?.['official-artwork']?.front_default ||
    pokemon.sprites?.front_default

  return (
    <article className="pokemon-card">
      <header className="pokemon-header">
        <h2 className="pokemon-nome">{pokemon.name}</h2>
        <span className="pokemon-id">#{pokemon.id}</span>
      </header>

      <div className="pokemon-imagem-container">
        {officialArtwork ? (
          <img
            src={officialArtwork}
            alt={`Imagem oficial de ${pokemon.name}`}
            className="pokemon-imagem"
          />
        ) : (
          <div className="pokemon-imagem-fallback">
            Imagem não disponível
          </div>
        )}
      </div>

      <section className="pokemon-info">
        <div className="info-section">
          <h3>Tipos</h3>
          <div className="tipos-container">
            {tipos.length > 0 ? (
              tipos.map((tipo) => (
                <span key={tipo} className={`tipo-badge tipo-${tipo}`}>
                  {tipo}
                </span>
              ))
            ) : (
              <span className="info-texto-fraco">
                Nenhuma informação de tipo disponível.
              </span>
            )}
          </div>
        </div>

        <div className="info-section">
          <h3>Estatísticas</h3>
          <div className="stats-container">
            {pokemon.stats?.map((stat) => (
              <div key={stat.stat.name} className="stat-item">
                <span className="stat-name">{stat.stat.name}:</span>
                <span className="stat-value">{stat.base_stat}</span>
              </div>
            )) ?? (
              <span className="info-texto-fraco">
                Nenhuma estatística disponível.
              </span>
            )}
          </div>
        </div>

        <div className="info-section">
          <h3>Habilidades</h3>
          <div className="habilidades-container">
            {habilidades.length > 0 ? (
              habilidades.map((habilidade) => (
                <span key={habilidade} className="habilidade-badge">
                  {habilidade}
                </span>
              ))
            ) : (
              <span className="info-texto-fraco">
                Nenhuma habilidade cadastrada.
              </span>
            )}
          </div>
        </div>

        <div className="info-section">
          <h3>Peso e altura</h3>
          <div className="peso-altura">
            <p>
              Peso:{' '}
              {pesoKg !== null ? `${pesoKg.toFixed(1)} kg` : 'não informado'}
            </p>
            <p>
              Altura:{' '}
              {alturaM !== null ? `${alturaM.toFixed(1)} m` : 'não informada'}
            </p>
          </div>
        </div>
      </section>
    </article>
  )
}

export default PokemonCard
