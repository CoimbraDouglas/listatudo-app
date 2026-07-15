import { Plus } from 'lucide-react';

// Botão flutuante "+" (Floating Action Button), respeitando safe-area do iOS.
export function Fab({
  onClick,
  label = 'Adicionar',
  cor = 'var(--primary-btn)',
}: {
  onClick: () => void;
  label?: string;
  cor?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="fixed right-5 z-30 flex h-16 w-16 items-center justify-center rounded-full text-white shadow-xl shadow-black/40 transition active:scale-90"
      style={{
        backgroundColor: cor,
        bottom: 'calc(env(safe-area-inset-bottom) + 1.25rem)',
      }}
    >
      <Plus size={30} strokeWidth={2.5} />
    </button>
  );
}
