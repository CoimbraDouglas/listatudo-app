import type { ReactNode } from 'react';

// Estado vazio com emoji simpático e CTA.
export function EstadoVazio({
  emoji,
  titulo,
  descricao,
  acao,
}: {
  emoji: string;
  titulo: string;
  descricao: string;
  acao?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-8 py-16 text-center">
      <div className="mb-4 text-6xl" aria-hidden="true">{emoji}</div>
      <h2 className="mb-1 text-lg font-bold text-fg">{titulo}</h2>
      <p className="mb-6 max-w-xs text-sm text-muted">{descricao}</p>
      {acao}
    </div>
  );
}
