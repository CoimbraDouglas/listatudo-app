import Dexie, { type Table } from 'dexie';
import type { Lista, Item } from '../models/types';

// Banco local (IndexedDB) — fonte da verdade dos dados, funciona 100% offline.
export class ListaTudoDB extends Dexie {
  listas!: Table<Lista, string>;
  itens!: Table<Item, string>;

  constructor() {
    super('listatudo');
    this.version(1).stores({
      listas: 'id, tipo, atualizadaEm, arquivada',
      itens: 'id, listaId, categoria, comprado, ordem',
    });
  }
}

export const db = new ListaTudoDB();
