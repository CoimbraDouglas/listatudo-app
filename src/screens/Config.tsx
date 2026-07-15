import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  Download,
  Upload,
  Share,
  Plus,
  Wallet,
  ShoppingCart,
} from 'lucide-react';
import { useUIStore } from '../store/uiStore';
import { exportarBackupJSON, importarBackupJSON } from '../lib/backup';

export function Config() {
  const navigate = useNavigate();
  const comportamento = useUIStore((s) => s.comportamentoComprado);
  const setComportamento = useUIStore((s) => s.setComportamentoComprado);
  const inputArquivo = useRef<HTMLInputElement>(null);
  const [aviso, setAviso] = useState<string | null>(null);

  async function aoImportar(e: React.ChangeEvent<HTMLInputElement>) {
    const arquivo = e.target.files?.[0];
    if (!arquivo) return;
    try {
      const texto = await arquivo.text();
      const modo = confirm(
        'OK = SUBSTITUIR todos os dados atuais pelo backup.\nCancelar = MESCLAR com os dados atuais.',
      )
        ? 'substituir'
        : 'mesclar';
      const r = await importarBackupJSON(texto, modo);
      setAviso(`Backup importado: ${r.listas} listas e ${r.itens} itens.`);
    } catch (err) {
      setAviso('Não foi possível importar: ' + (err as Error).message);
    } finally {
      if (inputArquivo.current) inputArquivo.current.value = '';
    }
  }

  return (
    <div className="flex min-h-full flex-col">
      <header className="pt-safe flex items-center gap-3 bg-surface px-4 pb-4">
        <button
          type="button"
          aria-label="Voltar"
          onClick={() => navigate('/')}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-press text-fg transition active:scale-90"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-fg">Configurações</h1>
      </header>

      <main className="pb-safe flex-1 space-y-6 px-4 py-5">
        {aviso && (
          <div
            role="status"
            className="rounded-xl bg-success-soft px-4 py-3 text-sm text-success"
          >
            {aviso}
          </div>
        )}

        {/* Moeda */}
        <Secao titulo="Geral" icone={<Wallet size={18} />}>
          <div className="flex items-center justify-between px-4 py-3">
            <span className="text-fg">Moeda</span>
            <span className="font-medium text-muted">Real (R$) · pt-BR</span>
          </div>
        </Secao>

        {/* Comportamento de itens comprados */}
        <Secao titulo="Itens comprados" icone={<ShoppingCart size={18} />}>
          <RadioLinha
            titulo="Vão para o fim da lista"
            descricao="Ficam visíveis, riscados, no final."
            ativo={comportamento === 'fim'}
            onClick={() => setComportamento('fim')}
          />
          <div className="mx-4 border-t border-line" />
          <RadioLinha
            titulo="Somem (ocultos por padrão)"
            descricao='Aparecem só ao desativar "Só faltam".'
            ativo={comportamento === 'somem'}
            onClick={() => setComportamento('somem')}
          />
        </Secao>

        {/* Backup */}
        <Secao titulo="Backup dos dados" icone={<Download size={18} />}>
          <p className="px-4 pt-3 text-xs text-muted">
            Seus dados ficam só neste aparelho. Exporte de tempos em tempos para não
            perder ao trocar de celular. (Sincronização em nuvem chega na Fase 3.)
          </p>
          <button
            type="button"
            onClick={() => exportarBackupJSON()}
            className="flex w-full items-center gap-3 px-4 py-3 text-left font-medium text-fg transition active:bg-press"
          >
            <Download size={20} className="text-muted" />
            Exportar backup (.json)
          </button>
          <div className="mx-4 border-t border-line" />
          <button
            type="button"
            onClick={() => inputArquivo.current?.click()}
            className="flex w-full items-center gap-3 px-4 py-3 text-left font-medium text-fg transition active:bg-press"
          >
            <Upload size={20} className="text-muted" />
            Importar backup (.json)
          </button>
          <input
            ref={inputArquivo}
            type="file"
            accept="application/json,.json"
            onChange={aoImportar}
            className="hidden"
          />
        </Secao>

        {/* Tutorial iPhone */}
        <Secao titulo="Instalar no iPhone" icone={<Plus size={18} />}>
          <ol className="space-y-2 px-4 py-3 text-sm text-muted">
            <li className="flex gap-2">
              <span className="font-bold text-primary">1.</span>
              Abra este app no <span className="font-semibold">Safari</span>.
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-primary">2.</span>
              <span>
                Toque em{' '}
                <Share className="inline align-text-bottom" size={15} />{' '}
                <span className="font-semibold">Compartilhar</span>.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-primary">3.</span>
              Escolha{' '}
              <span className="font-semibold">Adicionar à Tela de Início</span>.
            </li>
            <li className="flex gap-2">
              <span className="font-bold text-primary">4.</span>
              Pronto! O app abre offline, em tela cheia.
            </li>
          </ol>
        </Secao>

        <p className="pt-2 text-center text-xs text-subtle">
          ListaTudo · v1.0 · funciona 100% offline
        </p>
      </main>
    </div>
  );
}

function Secao({
  titulo,
  icone,
  children,
}: {
  titulo: string;
  icone: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-2 flex items-center gap-2 px-1 text-sm font-bold uppercase tracking-wide text-muted">
        <span className="text-subtle">{icone}</span>
        {titulo}
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">{children}</div>
    </section>
  );
}

function RadioLinha({
  titulo,
  descricao,
  ativo,
  onClick,
}: {
  titulo: string;
  descricao: string;
  ativo: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center gap-3 px-4 py-3 text-left transition active:bg-press"
    >
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
          ativo ? 'border-primary' : 'border-line-strong'
        }`}
      >
        {ativo && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
      </span>
      <span>
        <span className="block font-medium text-fg">{titulo}</span>
        <span className="block text-xs text-muted">{descricao}</span>
      </span>
    </button>
  );
}
