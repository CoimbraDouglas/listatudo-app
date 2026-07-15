import { db } from './db';
import type { Item, Lista, Prioridade } from '../models/types';
import { metaDoTipo } from '../lib/tipos';
import { novoId } from '../lib/format';

// Dados seed extraídos da planilha real do usuário ("Mudança de Apartamento").
// Só são inseridos no primeiro boot, quando o banco está vazio.

type SeedItem = {
  categoria?: string;
  nome: string;
  descricao?: string;
  qtd?: number;
  min?: number;
  medio?: number;
  ideal?: number;
  prioridade: Prioridade;
};

const ITENS_BASICOS: SeedItem[] = [
  { categoria: 'Cozinha', nome: 'Pratos rasos', descricao: 'Uso diário', qtd: 4, min: 60, medio: 80, ideal: 120, prioridade: 'Alta' },
  { categoria: 'Cozinha', nome: 'Copos', descricao: 'Vidro', qtd: 4, min: 20, medio: 40, ideal: 60, prioridade: 'Alta' },
  { categoria: 'Cozinha', nome: 'Talheres', descricao: 'Jogo', qtd: 1, min: 50, medio: 80, ideal: 150, prioridade: 'Alta' },
  { categoria: 'Cozinha', nome: 'Panela pequena', qtd: 1, min: 60, medio: 80, ideal: 120, prioridade: 'Alta' },
  { categoria: 'Cozinha', nome: 'Panela média', qtd: 1, min: 90, medio: 120, ideal: 180, prioridade: 'Alta' },
  { categoria: 'Cozinha', nome: 'Frigideira', qtd: 1, min: 60, medio: 90, ideal: 150, prioridade: 'Alta' },
  { categoria: 'Limpeza', nome: 'Vassoura', qtd: 1, min: 25, medio: 40, ideal: 60, prioridade: 'Alta' },
  { categoria: 'Limpeza', nome: 'Rodo', qtd: 1, min: 20, medio: 35, ideal: 50, prioridade: 'Alta' },
  { categoria: 'Banheiro', nome: 'Toalha banho', qtd: 2, min: 70, medio: 100, ideal: 180, prioridade: 'Alta' },
  { categoria: 'Quarto', nome: 'Jogo de lençol', qtd: 2, min: 120, medio: 200, ideal: 350, prioridade: 'Alta' },
  { categoria: 'Quarto', nome: 'Travesseiros', qtd: 2, min: 80, medio: 120, ideal: 240, prioridade: 'Alta' },
  { categoria: 'Organização', nome: 'Cabides', descricao: '20 un.', qtd: 20, min: 30, medio: 60, ideal: 120, prioridade: 'Média' },
];

const MOVEIS: SeedItem[] = [
  { nome: 'Cama', min: 500, medio: 900, ideal: 1800, prioridade: 'Alta' },
  { nome: 'Colchão', min: 600, medio: 1200, ideal: 2500, prioridade: 'Alta' },
  { nome: 'Guarda-roupa', min: 500, medio: 1200, ideal: 3000, prioridade: 'Alta' },
  { nome: 'Sofá', min: 700, medio: 1500, ideal: 3500, prioridade: 'Média' },
  { nome: 'Mesa', min: 300, medio: 700, ideal: 1500, prioridade: 'Média' },
];

const ELETRO: SeedItem[] = [
  { nome: 'Geladeira', min: 1800, medio: 2800, ideal: 4500, prioridade: 'Alta' },
  { nome: 'Fogão', min: 700, medio: 1200, ideal: 2200, prioridade: 'Alta' },
  { nome: 'Micro-ondas', min: 400, medio: 700, ideal: 1200, prioridade: 'Média' },
  { nome: 'Máquina de lavar', min: 1400, medio: 2200, ideal: 3500, prioridade: 'Alta' },
  { nome: 'Air Fryer', min: 250, medio: 450, ideal: 800, prioridade: 'Baixa' },
];

function criarLista(
  nome: string,
  tipo: Lista['tipo'],
  orcamento?: number,
): Lista {
  const meta = metaDoTipo(tipo);
  const agora = Date.now();
  return {
    id: novoId(),
    nome,
    tipo,
    cor: meta.cor,
    icone: meta.icone,
    orcamento,
    recorrente: tipo.startsWith('mensal-'),
    criadaEm: agora,
    atualizadaEm: agora,
    arquivada: false,
  };
}

function criarItens(listaId: string, seeds: SeedItem[]): Item[] {
  const agora = Date.now();
  return seeds.map((s, i) => ({
    id: novoId(),
    listaId,
    nome: s.nome,
    categoria: s.categoria ?? 'Geral',
    descricao: s.descricao,
    quantidade: s.qtd ?? 1,
    unidade: 'un',
    precoMin: s.min,
    precoMedio: s.medio,
    precoIdeal: s.ideal,
    prioridade: s.prioridade,
    comprado: false,
    ordem: i,
    criadoEm: agora,
  }));
}

// Popula o banco só se estiver vazio. Retorna true se semeou.
export async function seedSeVazio(): Promise<boolean> {
  const qtd = await db.listas.count();
  if (qtd > 0) return false;

  // Orçamentos com folga sobre o total planejado (preço ideal), para uma
  // primeira impressão saudável — o estado "estourou" aparece ao ajustar valores.
  const listaBasicos = criarLista('Itens Básicos', 'utensilios', 6000);
  const listaMoveis = criarLista('Móveis', 'moveis', 15000);
  const listaEletro = criarLista('Eletrodomésticos', 'eletrodomesticos', 14000);

  await db.transaction('rw', db.listas, db.itens, async () => {
    await db.listas.bulkAdd([listaBasicos, listaMoveis, listaEletro]);
    await db.itens.bulkAdd([
      ...criarItens(listaBasicos.id, ITENS_BASICOS),
      ...criarItens(listaMoveis.id, MOVEIS),
      ...criarItens(listaEletro.id, ELETRO),
    ]);
  });

  return true;
}
