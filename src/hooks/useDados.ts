import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import type { Item, Lista } from '../models/types';

// Hooks reativos: qualquer mudança no Dexie re-renderiza a UI automaticamente.

export function useListas(incluirArquivadas = false): Lista[] | undefined {
  return useLiveQuery(async () => {
    const todas = await db.listas.orderBy('atualizadaEm').reverse().toArray();
    return incluirArquivadas ? todas : todas.filter((l) => !l.arquivada);
  }, [incluirArquivadas]);
}

export function useLista(id: string | undefined): Lista | undefined {
  return useLiveQuery(async () => {
    if (!id) return undefined;
    return db.listas.get(id);
  }, [id]);
}

export function useItens(listaId: string | undefined): Item[] | undefined {
  return useLiveQuery(async () => {
    if (!listaId) return [];
    return db.itens.where('listaId').equals(listaId).toArray();
  }, [listaId]);
}

// Todos os itens (usado na Home para calcular progresso/gasto de cada lista).
export function useTodosItens(): Item[] | undefined {
  return useLiveQuery(() => db.itens.toArray(), []);
}
