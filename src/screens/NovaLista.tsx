import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Check } from 'lucide-react';
import { TIPOS_LISTA } from '../lib/tipos';
import { IconeLista } from '../lib/icones';
import { criarLista } from '../repositories/listasRepo';
import type { TipoLista } from '../models/types';

export function NovaLista() {
  const navigate = useNavigate();
  const [tipo, setTipo] = useState<TipoLista>('mensal-mercado');
  const [nome, setNome] = useState('');
  const [orcamento, setOrcamento] = useState('');
  const [recorrente, setRecorrente] = useState(true);
  const [criando, setCriando] = useState(false);

  const meta = TIPOS_LISTA.find((t) => t.tipo === tipo)!;

  function escolherTipo(t: TipoLista) {
    setTipo(t);
    const m = TIPOS_LISTA.find((x) => x.tipo === t)!;
    setRecorrente(t.startsWith('mensal-'));
    // Preenche o nome com o rótulo do tipo se ainda estiver vazio.
    if (!nome.trim()) setNome(m.label);
  }

  async function criar() {
    setCriando(true);
    const orc = orcamento.trim() ? Number(orcamento.replace(',', '.')) : undefined;
    const lista = await criarLista({
      nome: nome.trim() || meta.label,
      tipo,
      orcamento: orc != null && !Number.isNaN(orc) ? orc : undefined,
      recorrente,
    });
    navigate(`/lista/${lista.id}`);
  }

  return (
    <div className="flex min-h-full flex-col">
      <header
        className="pt-safe flex items-center gap-3 px-4 pb-4 transition-colors"
        style={{ backgroundColor: meta.cor }}
      >
        <button
          type="button"
          aria-label="Voltar"
          onClick={() => navigate('/')}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-black/20 text-white active:scale-90"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-white">Nova lista</h1>
      </header>

      <main className="pb-safe flex-1 space-y-6 px-4 py-5">
        {/* Escolha do tipo */}
        <section>
          <p className="mb-3 text-sm font-medium text-muted">Tipo de lista</p>
          <div className="grid grid-cols-2 gap-3">
            {TIPOS_LISTA.map((t) => {
              const ativo = t.tipo === tipo;
              return (
                <button
                  key={t.tipo}
                  type="button"
                  onClick={() => escolherTipo(t.tipo)}
                  className={`relative flex items-center gap-2 overflow-hidden rounded-2xl p-3 text-left transition active:scale-95 ${
                    ativo ? 'ring-2 ring-white' : ''
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${t.gradiente[0]}, ${t.gradiente[1]})`,
                  }}
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/25 text-white">
                    <IconeLista chave={t.icone} size={18} />
                  </div>
                  <span className="text-sm font-bold leading-tight text-white">
                    {t.label}
                  </span>
                  {ativo && (
                    <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-white text-slate-900 shadow">
                      <Check size={14} strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Nome */}
        <section>
          <label className="mb-1 block text-sm font-medium text-muted">
            Nome da lista
          </label>
          <input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder={meta.label}
            className="input"
          />
        </section>

        {/* Orçamento */}
        <section>
          <label className="mb-1 block text-sm font-medium text-muted">
            Orçamento (opcional)
          </label>
          <input
            value={orcamento}
            onChange={(e) => setOrcamento(e.target.value)}
            inputMode="decimal"
            placeholder="Ex.: 500"
            className="input"
          />
        </section>

        {/* Recorrente */}
        <section>
          <button
            type="button"
            onClick={() => setRecorrente((v) => !v)}
            className="flex w-full items-center justify-between rounded-xl border border-line bg-surface px-4 py-3"
          >
            <div className="text-left">
              <p className="font-medium text-fg">Lista recorrente</p>
              <p className="text-xs text-muted">
                Para reaproveitar todo mês (mercado, sacolão)
              </p>
            </div>
            <span
              className={`relative h-7 w-12 rounded-full transition ${
                recorrente ? '' : 'bg-line-strong'
              }`}
              style={recorrente ? { backgroundColor: meta.cor } : undefined}
            >
              <span
                className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-all ${
                  recorrente ? 'left-6' : 'left-1'
                }`}
              />
            </span>
          </button>
        </section>
      </main>

      <div className="pb-safe sticky bottom-0 border-t border-line bg-bg/90 px-4 py-3 backdrop-blur">
        <button
          type="button"
          disabled={criando}
          onClick={criar}
          className="w-full rounded-xl py-3.5 font-bold text-white transition active:scale-95 disabled:opacity-50"
          style={{ backgroundColor: meta.cor }}
        >
          Criar lista
        </button>
      </div>
    </div>
  );
}
