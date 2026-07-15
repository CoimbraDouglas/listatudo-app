import type { TipoLista } from '../models/types';

// Metadados de cada tipo de lista: rótulo, cor característica, ícone e se usa faixa de preço.
export interface TipoMeta {
  tipo: TipoLista;
  label: string;
  cor: string; // hex
  icone: string; // chave em lib/icones
  usaPreco: boolean; // móveis/eletro/utensílios usam faixa de preço; mensais não
  gradiente: [string, string]; // para o header colorido
}

export const TIPOS: Record<TipoLista, TipoMeta> = {
  moveis: {
    tipo: 'moveis',
    label: 'Móveis',
    cor: '#6366F1',
    icone: 'sofa',
    usaPreco: true,
    gradiente: ['#818CF8', '#4F46E5'],
  },
  eletrodomesticos: {
    tipo: 'eletrodomesticos',
    label: 'Eletrodomésticos',
    cor: '#06B6D4',
    icone: 'eletro',
    usaPreco: true,
    gradiente: ['#22D3EE', '#0891B2'],
  },
  utensilios: {
    tipo: 'utensilios',
    label: 'Utensílios / Enxoval',
    cor: '#EC4899',
    icone: 'utensilios',
    usaPreco: true,
    gradiente: ['#F472B6', '#DB2777'],
  },
  'mensal-mercado': {
    tipo: 'mensal-mercado',
    label: 'Mercado (mensal)',
    cor: '#22C55E',
    icone: 'mercado',
    usaPreco: false,
    gradiente: ['#4ADE80', '#16A34A'],
  },
  'mensal-sacolao': {
    tipo: 'mensal-sacolao',
    label: 'Sacolão (mensal)',
    cor: '#F97316',
    icone: 'sacolao',
    usaPreco: false,
    gradiente: ['#FB923C', '#EA580C'],
  },
  livre: {
    tipo: 'livre',
    label: 'Livre',
    cor: '#8B5CF6',
    icone: 'livre',
    usaPreco: true,
    gradiente: ['#A78BFA', '#7C3AED'],
  },
};

export const TIPOS_LISTA = Object.values(TIPOS);

export function metaDoTipo(tipo: TipoLista): TipoMeta {
  return TIPOS[tipo] ?? TIPOS.livre;
}
