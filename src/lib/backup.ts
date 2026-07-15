import { db } from '../db/db';
import type { Item, Lista } from '../models/types';

interface Backup {
  app: 'listatudo';
  versao: 1;
  exportadoEm: number;
  listas: Lista[];
  itens: Item[];
}

// Exporta todo o banco como um arquivo JSON e dispara o download.
export async function exportarBackupJSON(): Promise<void> {
  const [listas, itens] = await Promise.all([
    db.listas.toArray(),
    db.itens.toArray(),
  ]);
  const backup: Backup = {
    app: 'listatudo',
    versao: 1,
    exportadoEm: Date.now(),
    listas,
    itens,
  };
  const blob = new Blob([JSON.stringify(backup, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const data = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `listatudo-backup-${data}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

// Importa um backup JSON. modo 'substituir' apaga tudo antes; 'mesclar' soma.
export async function importarBackupJSON(
  texto: string,
  modo: 'substituir' | 'mesclar',
): Promise<{ listas: number; itens: number }> {
  const dados = JSON.parse(texto) as Backup;
  if (dados.app !== 'listatudo' || !Array.isArray(dados.listas)) {
    throw new Error('Arquivo de backup inválido.');
  }
  await db.transaction('rw', db.listas, db.itens, async () => {
    if (modo === 'substituir') {
      await db.listas.clear();
      await db.itens.clear();
    }
    await db.listas.bulkPut(dados.listas);
    await db.itens.bulkPut(dados.itens ?? []);
  });
  return { listas: dados.listas.length, itens: (dados.itens ?? []).length };
}
