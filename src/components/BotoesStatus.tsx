import type { FiltroStatus } from '../types/rickandmorty';

interface Props {
  filtroAtivo: FiltroStatus;
  onFiltroChange: (status: FiltroStatus) => void;
}

function BotoesStatus({ filtroAtivo, onFiltroChange }: Props) {
  const opcoes = ['all', 'alive', 'dead', 'unknown'] as FiltroStatus[];

  return (
    <div className="filtros">
      {opcoes.map((op) => (
        <button
          key={op}
          className={`btn-filtro ${filtroAtivo === op ? 'ativo' : ''}`}
          onClick={() => onFiltroChange(op)}
        >
          {op === 'all' ? 'Todos' : op.charAt(0).toUpperCase() + op.slice(1)}
        </button>
      ))}
    </div>
  );
}

export default BotoesStatus;