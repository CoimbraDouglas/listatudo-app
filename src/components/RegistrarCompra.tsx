import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { BottomSheet } from './BottomSheet';
import type { Item } from '../models/types';
import { precoPlanejadoItem } from '../lib/calculos';
import { formatarMoeda } from '../lib/format';

function paraNumero(v: string): number | undefined {
  const t = v.trim().replace(/\./g, '').replace(',', '.');
  if (!t) return undefined;
  const n = Number(t);
  return Number.isNaN(n) || n < 0 ? undefined : n;
}

// Modal que aparece ao marcar um item como comprado: registra o valor total gasto.
// O valor previsto aparece "no fundo" do campo (placeholder) como referência.
export function RegistrarCompra({
  item,
  cor,
  onConfirmar,
  onCancelar,
}: {
  item: Item | null;
  cor: string;
  onConfirmar: (precoPago?: number) => void;
  onCancelar: () => void;
}) {
  const [valor, setValor] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const previsto = item ? precoPlanejadoItem(item) : 0;
  const temPrevisto = previsto > 0;
  const previstoTexto = previsto.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  // Reseta o campo sempre que abrir para um item novo e foca o input.
  useEffect(() => {
    if (item) {
      setValor('');
      // pequeno atraso para o teclado/foco após a animação
      const t = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(t);
    }
  }, [item]);

  const confirmar = () => onConfirmar(paraNumero(valor));

  return (
    <BottomSheet aberto={item != null} onFechar={onCancelar} titulo="Registrar compra">
      {item && (
        <div>
          <div className="mb-4">
            <p className="text-lg font-bold text-fg">{item.nome}</p>
            <p className="text-sm text-muted">
              {item.quantidade} {item.unidade}
              {item.descricao ? ` · ${item.descricao}` : ''}
            </p>
          </div>

          <label className="mb-1.5 block text-sm font-medium text-muted">
            Quanto você gastou?
          </label>
          <div
            className="flex items-center gap-2 rounded-xl border-2 bg-[var(--input-bg)] px-4 py-3"
            style={{ borderColor: cor }}
          >
            <span className="text-lg font-semibold text-muted">R$</span>
            <input
              ref={inputRef}
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') confirmar();
              }}
              inputMode="decimal"
              // "no fundo da barra": o valor previsto aparece como referência
              placeholder={temPrevisto ? previstoTexto : '0,00'}
              className="w-full bg-transparent text-xl font-bold text-fg outline-none placeholder:font-semibold placeholder:text-subtle"
            />
          </div>

          {temPrevisto && (
            <button
              type="button"
              onClick={() => setValor(previstoTexto)}
              className="mt-2 inline-flex items-center gap-1 rounded-full bg-surface-2 px-3 py-1.5 text-xs font-medium text-fg transition active:scale-95"
            >
              Previsto: {formatarMoeda(previsto)} · toque para usar
            </button>
          )}

          <div className="mt-5 space-y-2">
            <button
              type="button"
              onClick={confirmar}
              className="flex w-full items-center justify-center gap-2 rounded-xl py-3.5 font-bold text-white transition active:scale-95"
              style={{ backgroundColor: cor }}
            >
              <Check size={20} strokeWidth={3} />
              Confirmar compra
            </button>
            <button
              type="button"
              onClick={onCancelar}
              className="w-full rounded-xl py-2.5 text-sm font-medium text-muted active:text-fg"
            >
              Cancelar
            </button>
          </div>
          <p className="mt-2 text-center text-xs text-subtle">
            Pode deixar em branco para marcar sem informar o valor.
          </p>
        </div>
      )}
    </BottomSheet>
  );
}
