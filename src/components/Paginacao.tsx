import type { ApiInfo } from '../types/rickandmorty';

interface Props {
  info: ApiInfo;
  pagina: number;
  onPaginaChange: (pagina: number) => void;
}

function Paginacao({ info, pagina, onPaginaChange }: Props) {
  return (
    <div className="paginacao">
      <span className="pag-info">
        {info.count} personagens · Página {pagina} de {info.pages}
      </span>
      <div className="pag-botoes">
        <button
          className="btn-pag"
          disabled={!info.prev}
          onClick={() => onPaginaChange(pagina - 1)}
        >
          ← Anterior
        </button>
        <button
          className="btn-pag"
          disabled={!info.next}
          onClick={() => onPaginaChange(pagina + 1)}
        >
          Próxima →
        </button>
      </div>
    </div>
  );
}

export default Paginacao;