import type { ReactNode } from 'react';
import { useEffect } from 'react';

// Painel deslizante de baixo (bottom sheet), estilo iOS.
export function BottomSheet({
  aberto,
  onFechar,
  titulo,
  children,
}: {
  aberto: boolean;
  onFechar: () => void;
  titulo?: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (aberto) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [aberto]);

  if (!aberto) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onFechar}
      />
      <div className="animate-slide-up pb-safe relative mx-auto w-full max-w-md rounded-t-3xl border-t border-line bg-surface p-5 text-fg shadow-2xl">
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-line-strong" />
        {titulo && (
          <h2 className="mb-4 text-lg font-bold text-fg">{titulo}</h2>
        )}
        {children}
      </div>
    </div>
  );
}
