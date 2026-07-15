import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings, ChevronDown, Archive } from 'lucide-react';
import { useListas, useTodosItens } from '../hooks/useDados';
import { ListaCard } from '../components/ListaCard';
import { Fab } from '../components/Fab';
import { EstadoVazio } from '../components/EstadoVazio';
import { DicaInstalarIOS } from '../components/DicaInstalarIOS';
import type { Item } from '../models/types';

export function Home() {
  const navigate = useNavigate();
  const listas = useListas(true); // inclui arquivadas; separamos abaixo
  const todosItens = useTodosItens();
  const [mostrarArquivadas, setMostrarArquivadas] = useState(false);

  // Agrupa itens por listaId uma única vez.
  const itensPorLista = useMemo(() => {
    const mapa = new Map<string, Item[]>();
    for (const it of todosItens ?? []) {
      const arr = mapa.get(it.listaId) ?? [];
      arr.push(it);
      mapa.set(it.listaId, arr);
    }
    return mapa;
  }, [todosItens]);

  const ativas = (listas ?? []).filter((l) => !l.arquivada);
  const arquivadas = (listas ?? []).filter((l) => l.arquivada);

  const carregando = listas === undefined || todosItens === undefined;

  return (
    <div className="flex min-h-full flex-col">
      {/* Header */}
      <header className="pt-safe sticky top-0 z-20 bg-bg/80 px-4 pb-3 backdrop-blur-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="leading-none">
              <img
                src={`${import.meta.env.BASE_URL}logo-listatudo.png`}
                alt="ListaTudo"
                draggable={false}
                className="h-9 w-auto select-none"
              />
            </h1>
            <p className="mt-1 text-sm text-muted">
              {ativas.length} {ativas.length === 1 ? 'lista ativa' : 'listas ativas'}
            </p>
          </div>
          <button
            type="button"
            aria-label="Configurações"
            onClick={() => navigate('/config')}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-muted transition active:scale-90"
          >
            <Settings size={22} />
          </button>
        </div>
      </header>

      <main className="pb-safe-fab flex-1">
        <DicaInstalarIOS />

        {carregando ? (
          <div className="space-y-3 px-4">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-28 animate-pulse rounded-3xl bg-surface"
              />
            ))}
          </div>
        ) : ativas.length === 0 && arquivadas.length === 0 ? (
          <EstadoVazio
            emoji="🛒"
            titulo="Nenhuma lista ainda"
            descricao="Crie sua primeira lista de compras e comece a organizar tudo."
            acao={
              <button
                type="button"
                onClick={() => navigate('/lista/nova')}
                className="rounded-full bg-primary-btn px-6 py-3 font-semibold text-white transition active:scale-95"
              >
                + Nova lista
              </button>
            }
          />
        ) : (
          <div className="space-y-3 px-4">
            {ativas.map((lista) => (
              <ListaCard
                key={lista.id}
                lista={lista}
                itens={itensPorLista.get(lista.id) ?? []}
              />
            ))}

            {/* Seção de arquivadas (colapsável) */}
            {arquivadas.length > 0 && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setMostrarArquivadas((v) => !v)}
                  className="flex w-full items-center gap-2 px-1 py-2 text-sm font-semibold text-muted"
                >
                  <Archive size={16} />
                  Arquivadas ({arquivadas.length})
                  <ChevronDown
                    size={16}
                    className={`ml-auto transition-transform ${
                      mostrarArquivadas ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mostrarArquivadas && (
                  <div className="space-y-3 pt-1 opacity-80">
                    {arquivadas.map((lista) => (
                      <ListaCard
                        key={lista.id}
                        lista={lista}
                        itens={itensPorLista.get(lista.id) ?? []}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>

      <Fab onClick={() => navigate('/lista/nova')} label="Nova lista" />
    </div>
  );
}
