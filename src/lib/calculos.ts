import type { Item } from '../models/types';

// Gasto planejado de um item: usa precoIdeal, senão precoMedio, senão precoMin.
export function precoPlanejadoItem(item: Item): number {
  const base = item.precoIdeal ?? item.precoMedio ?? item.precoMin ?? 0;
  return base * (item.quantidade || 1);
}

// Gasto real de um item. `precoPago` é o VALOR TOTAL gasto na linha do item
// (o quanto o usuário informa ao marcar como comprado), então não multiplicamos
// pela quantidade. Só conta se comprado e com preço pago.
export function precoRealItem(item: Item): number {
  if (!item.comprado || item.precoPago == null) return 0;
  return item.precoPago;
}

export interface ResumoLista {
  total: number;
  comprados: number;
  gastoPlanejado: number;
  gastoReal: number;
}

export function resumirLista(itens: Item[]): ResumoLista {
  let comprados = 0;
  let gastoPlanejado = 0;
  let gastoReal = 0;
  for (const item of itens) {
    if (item.comprado) comprados++;
    gastoPlanejado += precoPlanejadoItem(item);
    gastoReal += precoRealItem(item);
  }
  return {
    total: itens.length,
    comprados,
    gastoPlanejado,
    gastoReal,
  };
}
