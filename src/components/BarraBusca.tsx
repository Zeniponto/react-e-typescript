interface Props {
  busca: string;
  onBuscaChange: (valor: string) => void;
}

function BarraBusca({ busca, onBuscaChange }: Props) {
  return (
    <input
      type="text"
      className="campo-busca"
      placeholder="🔍 Buscar por nome..."
      value={busca}
      onChange={(e) => onBuscaChange(e.target.value)}
    />
  );
}

export default BarraBusca;