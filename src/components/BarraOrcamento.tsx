import { formatarMoeda } from '../lib/format';

// Barra que compara o gasto (planejado ou real) com o orçamento.
// Fica vermelha se estourar.
export function BarraOrcamento({
  gasto,
  orcamento,
  modo,
  onToggleModo,
  temReal,
}: {
  gasto: number;
  orcamento?: number;
  modo: 'planejado' | 'real';
  onToggleModo?: () => void;
  temReal?: boolean;
}) {
  const temOrcamento = orcamento != null && orcamento > 0;
  const pct = temOrcamento ? Math.min((gasto / orcamento!) * 100, 100) : 0;
  const estourou = temOrcamento && gasto > orcamento!;

  return (
    <div className="rounded-2xl bg-black/20 p-3 backdrop-blur">
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <button
          type="button"
          onClick={onToggleModo}
          disabled={!temReal}
          className="flex items-center gap-1 font-medium text-white/90 disabled:opacity-100"
        >
          <span>
            Gasto {modo === 'planejado' ? 'planejado' : 'real'}
          </span>
          {temReal && (
            <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px] uppercase tracking-wide">
              trocar
            </span>
          )}
        </button>
        <span className="font-bold tabular-nums text-white">
          {formatarMoeda(gasto)}
          {temOrcamento && (
            <span className="font-normal text-white/70">
              {' '}
              / {formatarMoeda(orcamento)}
            </span>
          )}
        </span>
      </div>
      {temOrcamento ? (
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/20">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              estourou ? 'bg-red-400' : 'bg-white'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
      ) : (
        <p className="text-xs text-white/60">Sem orçamento definido</p>
      )}
      {estourou && (
        <p className="mt-1 text-xs font-semibold text-red-200">
          Estourou {formatarMoeda(gasto - orcamento!)} acima do orçamento
        </p>
      )}
    </div>
  );
}
