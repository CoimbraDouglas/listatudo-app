import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { Item, Lista } from '../models/types';
import { metaDoTipo } from '../lib/tipos';
import { IconeLista } from '../lib/icones';
import { resumirLista } from '../lib/calculos';
import { formatarMoeda } from '../lib/format';

export function ListaCard({ lista, itens }: { lista: Lista; itens: Item[] }) {
  const navigate = useNavigate();
  const meta = metaDoTipo(lista.tipo);
  const resumo = resumirLista(itens);
  const pctItens =
    resumo.total > 0 ? Math.round((resumo.comprados / resumo.total) * 100) : 0;

  const gasto = resumo.gastoReal > 0 ? resumo.gastoReal : resumo.gastoPlanejado;
  const temOrcamento = lista.orcamento != null && lista.orcamento > 0;
  const estourou = temOrcamento && gasto > lista.orcamento!;

  return (
    <button
      type="button"
      onClick={() => navigate(`/lista/${lista.id}`)}
      className="group w-full overflow-hidden rounded-3xl text-left shadow-lg shadow-black/15 transition active:scale-[0.98]"
      style={{
        background: `linear-gradient(135deg, ${meta.gradiente[0]}, ${meta.gradiente[1]})`,
      }}
    >
      <div className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/25 text-white">
            <IconeLista chave={lista.icone} size={22} />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-lg font-bold leading-tight text-white">
              {lista.nome}
            </h3>
            <p className="text-xs font-medium text-white/80">{meta.label}</p>
          </div>
          <ChevronRight className="text-white/70" size={22} />
        </div>

        {/* Progresso de itens */}
        <div className="mt-4 flex items-center gap-2">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-black/25">
            <div
              className="h-full rounded-full bg-white transition-all duration-500"
              style={{ width: `${pctItens}%` }}
            />
          </div>
          <span className="shrink-0 text-xs font-bold tabular-nums text-white">
            {resumo.comprados}/{resumo.total}
          </span>
        </div>

        {/* Gasto vs. orçamento */}
        <div className="mt-2 flex items-center justify-between text-sm">
          <span className="font-semibold tabular-nums text-white">
            {formatarMoeda(gasto)}
          </span>
          {temOrcamento && (
            <span
              className={`text-xs font-medium ${
                estourou ? 'text-red-100' : 'text-white/80'
              }`}
            >
              {estourou ? 'acima de ' : 'de '}
              {formatarMoeda(lista.orcamento)}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
