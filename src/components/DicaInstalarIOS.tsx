import { useEffect, useState } from 'react';
import { Share, X, Plus } from 'lucide-react';

const CHAVE = 'listatudo-dica-ios-fechada';

// Detecta iPhone/iPad no Safari, ainda não instalado, e mostra como adicionar à tela inicial.
function ehIOS(): boolean {
  const ua = window.navigator.userAgent;
  const iOSClassico = /iPad|iPhone|iPod/.test(ua);
  // iPadOS moderno se identifica como Mac com toque
  const iPadOS = /Macintosh/.test(ua) && 'ontouchend' in document;
  return iOSClassico || iPadOS;
}

function estaInstalado(): boolean {
  // @ts-expect-error standalone é específico do iOS Safari
  const iosStandalone = window.navigator.standalone === true;
  const displayStandalone = window.matchMedia('(display-mode: standalone)').matches;
  return iosStandalone || displayStandalone;
}

export function DicaInstalarIOS() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const jaFechou = localStorage.getItem(CHAVE) === '1';
    if (!jaFechou && ehIOS() && !estaInstalado()) {
      setVisivel(true);
    }
  }, []);

  if (!visivel) return null;

  return (
    <div className="animate-slide-up mx-4 mb-4 rounded-2xl border border-primary/30 bg-primary-soft p-4">
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-btn text-white">
          <Plus size={20} />
        </div>
        <div className="flex-1 text-sm">
          <p className="mb-1 font-bold text-fg">Instale na tela de início</p>
          <p className="text-muted">
            No Safari, toque em <Share className="inline align-text-bottom" size={15} />{' '}
            <span className="font-semibold">Compartilhar</span> e depois em{' '}
            <span className="font-semibold">Adicionar à Tela de Início</span>. O app abre
            offline, como se fosse nativo.
          </p>
        </div>
        <button
          type="button"
          aria-label="Fechar dica"
          onClick={() => {
            localStorage.setItem(CHAVE, '1');
            setVisivel(false);
          }}
          className="shrink-0 text-muted"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
}
