import { useRef, useState } from 'react';
import { Check, Trash2, ShoppingBag } from 'lucide-react';
import type { Item } from '../models/types';
import { ChipPrioridade } from './ChipPrioridade';
import { formatarMoeda } from '../lib/format';
import { precoPlanejadoItem } from '../lib/calculos';

const LIMIAR = 80; // px para disparar a ação

export function ItemRow({
  item,
  usaPreco,
  onToggle,
  onExcluir,
  onEditar,
}: {
  item: Item;
  usaPreco: boolean;
  onToggle: () => void;
  onExcluir: () => void;
  onEditar: () => void;
}) {
  const [dx, setDx] = useState(0);
  const [arrastando, setArrastando] = useState(false);
  const inicio = useRef<number | null>(null);
  const moveu = useRef(false);

  function onPointerDown(e: React.PointerEvent) {
    inicio.current = e.clientX;
    moveu.current = false;
    setArrastando(true);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (inicio.current == null) return;
    const delta = e.clientX - inicio.current;
    if (Math.abs(delta) > 6) moveu.current = true;
    // limita o quanto pode arrastar
    setDx(Math.max(-140, Math.min(140, delta)));
  }

  function finalizar() {
    if (inicio.current == null) return;
    setArrastando(false);
    if (dx > LIMIAR) {
      onToggle();
    } else if (dx < -LIMIAR) {
      onExcluir();
    }
    setDx(0);
    inicio.current = null;
  }

  function onClickCorpo() {
    // Só abre edição se não foi um arrasto
    if (!moveu.current) onEditar();
  }

  const planejado = precoPlanejadoItem(item);
  const mostrarPreco = usaPreco && planejado > 0;

  return (
    <div className="relative overflow-hidden rounded-2xl">
      {/* Camada de fundo com as ações reveladas ao deslizar */}
      <div className="absolute inset-0 flex items-center justify-between px-5">
        <div
          className={`flex items-center gap-1 font-semibold text-white transition-opacity ${
            dx > 20 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Check size={22} />
          <span className="text-sm">Comprado</span>
        </div>
        <div
          className={`flex items-center gap-1 font-semibold text-white transition-opacity ${
            dx < -20 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="text-sm">Excluir</span>
          <Trash2 size={20} />
        </div>
      </div>
      {/* faixa colorida de fundo conforme a direção (cor fixa p/ contraste do texto branco) */}
      <div
        className={`absolute inset-0 rounded-2xl ${
          dx > 20 ? 'bg-emerald-700' : dx < -20 ? 'bg-red-600' : ''
        }`}
      />

      {/* Corpo do item */}
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finalizar}
        onPointerCancel={finalizar}
        onClick={onClickCorpo}
        style={{
          transform: `translateX(${dx}px)`,
          transition: arrastando ? 'none' : 'transform 0.25s ease',
          touchAction: 'pan-y',
        }}
        className={`relative flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 ${
          item.comprado ? 'opacity-60' : ''
        }`}
      >
        {/* Checkbox */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label={item.comprado ? 'Desmarcar' : 'Marcar como comprado'}
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition ${
            item.comprado
              ? 'animate-pop border-primary-btn bg-primary-btn text-white'
              : 'border-line-strong text-transparent'
          }`}
        >
          <Check size={18} strokeWidth={3} />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span
              className={`truncate font-semibold ${
                item.comprado ? 'text-muted line-through' : 'text-fg'
              }`}
            >
              {item.nome}
            </span>
            {item.prioridade === 'Alta' && !item.comprado && (
              <ChipPrioridade prioridade={item.prioridade} />
            )}
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted">
            <span className="tabular-nums">
              {item.quantidade} {item.unidade}
            </span>
            {item.descricao && (
              <>
                <span className="text-subtle">·</span>
                <span className="truncate">{item.descricao}</span>
              </>
            )}
          </div>
        </div>

        {/* Preço */}
        <div className="shrink-0 text-right">
          {item.comprado && item.precoPago != null ? (
            <div className="text-sm font-bold tabular-nums text-success">
              {formatarMoeda(item.precoPago)}
            </div>
          ) : mostrarPreco ? (
            <div className="text-sm font-semibold tabular-nums text-muted">
              {formatarMoeda(planejado)}
            </div>
          ) : (
            <ShoppingBag className="text-subtle" size={18} />
          )}
        </div>
      </div>
    </div>
  );
}
