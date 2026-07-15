import { db } from '../db/db';
import type { Item, Prioridade, Unidade } from '../models/types';
import { novoId } from '../lib/format';
import { tocarLista } from './listasRepo';

export interface ItemInput {
  nome: string;
  categoria?: string;
  descricao?: string;
  quantidade: number;
  unidade: Unidade;
  precoMin?: number;
  precoMedio?: number;
  precoIdeal?: number;
  precoPago?: number;
  prioridade: Prioridade;
  observacoes?: string;
}

export async function listarItens(listaId: string): Promise<Item[]> {
  return db.itens.where('listaId').equals(listaId).toArray();
}

export async function obterItem(id: string): Promise<Item | undefined> {
  return db.itens.get(id);
}

export async function criarItem(listaId: string, input: ItemInput): Promise<Item> {
  const maxOrdem = await db.itens
    .where('listaId')
    .equals(listaId)
    .toArray()
    .then((arr) => arr.reduce((m, it) => Math.max(m, it.ordem), -1));

  const item: Item = {
    id: novoId(),
    listaId,
    nome: input.nome.trim(),
    categoria: input.categoria?.trim() || 'Geral',
    descricao: input.descricao?.trim() || undefined,
    quantidade: input.quantidade || 1,
    unidade: input.unidade,
    precoMin: input.precoMin,
    precoMedio: input.precoMedio,
    precoIdeal: input.precoIdeal,
    precoPago: input.precoPago,
    prioridade: input.prioridade,
    observacoes: input.observacoes?.trim() || undefined,
    comprado: false,
    ordem: maxOrdem + 1,
    criadoEm: Date.now(),
  };
  await db.itens.add(item);
  await tocarLista(listaId);
  return item;
}

export async function atualizarItem(
  id: string,
  patch: Partial<Omit<Item, 'id' | 'listaId'>>,
): Promise<void> {
  const item = await db.itens.get(id);
  if (!item) return;
  await db.itens.update(id, patch);
  await tocarLista(item.listaId);
}

export async function alternarComprado(id: string): Promise<void> {
  const item = await db.itens.get(id);
  if (!item) return;
  await db.itens.update(id, { comprado: !item.comprado });
  await tocarLista(item.listaId);
}

// Marca como comprado registrando o valor total gasto (opcional).
export async function marcarComprado(
  id: string,
  precoPago?: number,
): Promise<void> {
  const item = await db.itens.get(id);
  if (!item) return;
  await db.itens.update(id, { comprado: true, precoPago });
  await tocarLista(item.listaId);
}

// Desmarca (volta a "falta comprar") e limpa o valor gasto.
export async function desmarcarComprado(id: string): Promise<void> {
  const item = await db.itens.get(id);
  if (!item) return;
  await db.itens.update(id, { comprado: false, precoPago: undefined });
  await tocarLista(item.listaId);
}

export async function excluirItem(id: string): Promise<void> {
  const item = await db.itens.get(id);
  if (!item) return;
  await db.itens.delete(id);
  await tocarLista(item.listaId);
}

// Nomes de itens usados como sugestões de autocomplete (itens frequentes).
export async function nomesFrequentes(limite = 40): Promise<string[]> {
  const todos = await db.itens.toArray();
  const contagem = new Map<string, number>();
  for (const it of todos) {
    const chave = it.nome.trim();
    if (!chave) continue;
    contagem.set(chave, (contagem.get(chave) ?? 0) + 1);
  }
  return [...contagem.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limite)
    .map(([nome]) => nome);
}

// Categorias já usadas (sugestões no formulário).
export async function categoriasUsadas(): Promise<string[]> {
  const todos = await db.itens.toArray();
  const set = new Set<string>();
  for (const it of todos) {
    if (it.categoria) set.add(it.categoria);
  }
  return [...set].sort((a, b) => a.localeCompare(b, 'pt-BR'));
}
