import { memo } from 'react';
import type { Personagem } from '../types/rickandmorty';
import { useFavoritos } from '../contexts/FavoritosContext';

interface Props {
  personagem: Personagem;
}

const CartaoPersonagem = memo(function CartaoPersonagem({ personagem }: Props) {
  const { toggleFavorito, isFavorito } = useFavoritos();
  const favoritado = isFavorito(personagem.id);

  const classeBadge =
    personagem.status === 'Alive'   ? 'badge-alive'   :
    personagem.status === 'Dead'    ? 'badge-dead'     :
                                      'badge-unknown';

  return (
    <div className={`card ${favoritado ? 'card-favorito' : ''}`}>
      <img
        src={personagem.image}
        alt={personagem.name}
        className="card-img"
      />
      <div className="card-body">
        <h3 className="card-nome">{personagem.name}</h3>
        <p className="card-especie">{personagem.species}</p>
        <span className={`badge ${classeBadge}`}>{personagem.status}</span>
        <button
          className={`btn-fav ${favoritado ? 'ativo' : ''}`}
          onClick={() => toggleFavorito(personagem.id)}
          aria-label={favoritado ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          {favoritado ? '❤️' : '🤍'}
        </button>
      </div>
    </div>
  );
});

export default CartaoPersonagem;