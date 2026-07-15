// Helpers de formatação (moeda e datas) em pt-BR.

const fmtMoeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

const fmtData = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

export function formatarMoeda(valor: number | undefined | null): string {
  if (valor == null || Number.isNaN(valor)) return fmtMoeda.format(0);
  return fmtMoeda.format(valor);
}

export function formatarData(epochMs: number): string {
  return fmtData.format(new Date(epochMs));
}

// Gera um id único. Usa crypto.randomUUID quando disponível.
export function novoId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
}
