// Modelo de dados central do app (compartilhado por Dexie, UI e repositórios).

export type Prioridade = 'Alta' | 'Média' | 'Baixa';

export type TipoLista =
  | 'moveis'
  | 'eletrodomesticos'
  | 'utensilios'
  | 'mensal-mercado'
  | 'mensal-sacolao'
  | 'livre';

export type Unidade = 'un' | 'kg' | 'g' | 'L' | 'ml' | 'pct' | 'maço' | 'dz';

export interface Lista {
  id: string; // uuid
  nome: string;
  tipo: TipoLista;
  cor: string; // cor do tema da lista (hex) — derivada do tipo, mas guardada para flexibilidade
  icone: string; // chave do ícone (ver lib/icones)
  orcamento?: number; // opcional
  recorrente: boolean;
  criadaEm: number; // epoch ms
  atualizadaEm: number;
  arquivada?: boolean;
}

export interface Item {
  id: string; // uuid
  listaId: string;
  nome: string;
  categoria?: string; // ex.: Cozinha, Limpeza, Hortifruti
  descricao?: string;
  quantidade: number;
  unidade: Unidade;
  precoMin?: number;
  precoMedio?: number;
  precoIdeal?: number;
  precoPago?: number; // valor TOTAL realmente gasto na linha (informado ao comprar)
  prioridade: Prioridade;
  comprado: boolean;
  observacoes?: string;
  ordem: number; // para ordenação manual
  criadoEm: number;
}

// Preferências guardadas em localStorage (não em Dexie).
export interface Preferencias {
  moeda: string; // 'BRL'
  locale: string; // 'pt-BR'
  // 'fim' = comprados vão para o fim; 'somem' = ficam ocultos por padrão
  comportamentoComprado: 'fim' | 'somem';
}

export const PRIORIDADES: Prioridade[] = ['Alta', 'Média', 'Baixa'];
export const UNIDADES: Unidade[] = ['un', 'kg', 'g', 'L', 'ml', 'pct', 'maço', 'dz'];
