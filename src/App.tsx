import { useState, useMemo } from 'react';
import { useFetch } from './hooks/useFetch';
import { useDebounce } from './hooks/useDebounce';
import { useFavoritos } from './contexts/FavoritosContext';
import type { RespostaAPI, FiltroStatus } from './types/rickandmorty';
import CartaoPersonagem from './components/CartaoPersonagem';
import BarraBusca from './components/BarraBusca';
import BotoesStatus from './components/BotoesStatus';
import Paginacao from './components/Paginacao';
import './App.css';

function App() {
  const [pagina, setPagina] = useState<number>(1);
  const [busca, setBusca] = useState<string>('');
  const [filtro, setFiltro] = useState<FiltroStatus>('all');

  const buscaDebounced = useDebounce(busca, 400);

  const url = `https://rickandmortyapi.com/api/character?page=${pagina}${
    filtro !== 'all' ? `&status=${filtro}` : ''
  }`;

  const { dados, loading, erro } = useFetch<RespostaAPI>(url);

  const personagensFiltrados = useMemo(
    () =>
      (dados?.results ?? []).filter((p) =>
        p.name.toLowerCase().includes(buscaDebounced.toLowerCase())
      ),
    [dados, buscaDebounced]
  );

  const { totalFavoritos } = useFavoritos();

  function handleFiltroChange(novoFiltro: FiltroStatus) {
    setFiltro(novoFiltro);
    setPagina(1);
    setBusca('');
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>🧬 Painel de Personagens</h1>
          <p className="subtitulo">Rick and Morty API</p>
        </div>
        {totalFavoritos > 0 && (
          <span className="badge-favoritos">❤️ {totalFavoritos} favoritos</span>
        )}
      </header>

      <div className="controles">
        <BarraBusca busca={busca} onBuscaChange={setBusca} />
        <BotoesStatus filtroAtivo={filtro} onFiltroChange={handleFiltroChange} />
      </div>

      {loading && <p className="status loading">⏳ Carregando...</p>}
      {erro && <p className="status erro">❌ {erro}</p>}

      {!loading && !erro && (
        <div className="grid">
          {personagensFiltrados.length > 0
            ? personagensFiltrados.map((p) => (
                <CartaoPersonagem key={p.id} personagem={p} />
              ))
            : <p className="vazio">Nenhum personagem encontrado.</p>
          }
        </div>
      )}

      {dados?.info && !loading && (
        <Paginacao
          info={dados.info}
          pagina={pagina}
          onPaginaChange={setPagina}
        />
      )}
    </div>
  );
}

export default App;