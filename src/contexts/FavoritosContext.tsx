import { createContext, useContext, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

// 1. Tipo do contexto
interface FavoritosContextType {
  favoritos: number[];
  toggleFavorito: (id: number) => void;
  isFavorito: (id: number) => boolean;
  totalFavoritos: number;
}

// 2. Criar o canal
const FavoritosContext = createContext<FavoritosContextType>(
  null as unknown as FavoritosContextType
);

// 3. Provider — fornece o valor para todos os filhos
export function FavoritosProvider({ children }: { children: ReactNode }) {
  const [favoritos, setFavoritos] = useLocalStorage<number[]>(
    'personagens-favoritos',
    []
  );

  function toggleFavorito(id: number) {
    setFavoritos(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  }

  const isFavorito = (id: number): boolean => favoritos.includes(id);

  return (
    <FavoritosContext.Provider
      value={{
        favoritos,
        toggleFavorito,
        isFavorito,
        totalFavoritos: favoritos.length,
      }}
    >
      {children}
    </FavoritosContext.Provider>
  );
}

// 4. Hook de consumo
export function useFavoritos(): FavoritosContextType {
  const ctx = useContext(FavoritosContext);
  if (!ctx) {
    throw new Error('useFavoritos deve ser usado dentro de FavoritosProvider');
  }
  return ctx;
}