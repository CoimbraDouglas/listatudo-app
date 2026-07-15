import type { CSSProperties } from 'react';
import type { Prioridade } from '../models/types';

// Tints que se adaptam ao tema via light-dark() nas cores base.
const CORES: Record<Prioridade, { bg: string; fg: string; ring: string }> = {
  Alta: {
    bg: 'light-dark(rgba(220,38,38,0.12), rgba(248,113,113,0.18))',
    fg: 'light-dark(#b91c1c, #fca5a5)',
    ring: 'light-dark(rgba(220,38,38,0.30), rgba(248,113,113,0.35))',
  },
  Média: {
    bg: 'light-dark(rgba(217,119,6,0.14), rgba(245,158,11,0.18))',
    fg: 'light-dark(#b45309, #fcd34d)',
    ring: 'light-dark(rgba(217,119,6,0.30), rgba(245,158,11,0.35))',
  },
  Baixa: {
    bg: 'light-dark(rgba(2,132,199,0.12), rgba(56,189,248,0.18))',
    fg: 'light-dark(#0369a1, #7dd3fc)',
    ring: 'light-dark(rgba(2,132,199,0.30), rgba(56,189,248,0.35))',
  },
};

export function ChipPrioridade({ prioridade }: { prioridade: Prioridade }) {
  const c = CORES[prioridade];
  return (
    <span
      className="inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1"
      style={{ backgroundColor: c.bg, color: c.fg, '--tw-ring-color': c.ring } as CSSProperties}
    >
      {prioridade}
    </span>
  );
}
