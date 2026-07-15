import { db } from '../db/db';
import type { Lista, TipoLista } from '../models/types';
import { metaDoTipo } from '../lib/tipos';
import { novoId } from '../lib/format';

export interface NovaListaInput {
  nome: string;
  tipo: TipoLista;
  orcamento?: number;
  recorrente?: boolean;
}

export async function listarListas(): Promise<Lista[]> {
  return db.listas.orderBy('atualizadaEm').reverse().toArray();
}

export async function obterLista(id: string): Promise<Lista | undefined> {
  return db.listas.get(id);
}

export async function criarLista(input: NovaListaInput): Promise<Lista> {
  const meta = metaDoTipo(input.tipo);
  const agora = Date.now();
  const lista: Lista = {
    id: novoId(),
    nome: input.nome.trim() || meta.label,
    tipo: input.tipo,
    cor: meta.cor,
    icone: meta.icone,
    orcamento: input.orcamento,
    recorrente: input.recorrente ?? input.tipo.startsWith('mensal-'),
    criadaEm: agora,
    atualizadaEm: agora,
    arquivada: false,
  };
  await db.listas.add(lista);
  return lista;
}

export async function atualizarLista(
  id: string,
  patch: Partial<Omit<Lista, 'id'>>,
): Promise<void> {
  await db.listas.update(id, { ...patch, atualizadaEm: Date.now() });
}

// "Toca" a lista para subir na ordenação da Home (usado ao mexer nos itens).
export async function tocarLista(id: string): Promise<void> {
  await db.listas.update(id, { atualizadaEm: Date.now() });
}

export async function arquivarLista(id: string, arquivada: boolean): Promise<void> {
  await atualizarLista(id, { arquivada });
}

export async function excluirLista(id: string): Promise<void> {
  await db.transaction('rw', db.listas, db.itens, async () => {
    await db.itens.where('listaId').equals(id).delete();
    await db.listas.delete(id);
  });
}

// Duplica uma lista com todos os seus itens (desmarcando comprados). Fase 2, já útil.
export async function duplicarLista(id: string): Promise<Lista | undefined> {
  const original = await db.listas.get(id);
  if (!original) return undefined;
  const itens = await db.itens.where('listaId').equals(id).toArray();
  const agora = Date.now();
  const nova: Lista = {
    ...original,
    id: novoId(),
    nome: `${original.nome} (cópia)`,
    criadaEm: agora,
    atualizadaEm: agora,
    arquivada: false,
  };
  await db.transaction('rw', db.listas, db.itens, async () => {
    await db.listas.add(nova);
    await db.itens.bulkAdd(
      itens.map((it) => ({
        ...it,
        id: novoId(),
        listaId: nova.id,
        comprado: false,
        precoPago: undefined,
        criadoEm: agora,
      })),
    );
  });
  return nova;
}

// Reinicia a lista: desmarca todos os itens (para listas recorrentes).
export async function reiniciarLista(id: string): Promise<void> {
  await db.transaction('rw', db.listas, db.itens, async () => {
    const itens = await db.itens.where('listaId').equals(id).toArray();
    await Promise.all(
      itens.map((it) =>
        db.itens.update(it.id, { comprado: false, precoPago: undefined }),
      ),
    );
    await tocarLista(id);
  });
}
