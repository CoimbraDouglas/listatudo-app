import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { metaDoTipo } from '../lib/tipos';
import { PRIORIDADES, UNIDADES } from '../models/types';
import type { Prioridade, Unidade } from '../models/types';
import {
  categoriasUsadas,
  criarItem,
  nomesFrequentes,
  obterItem,
  atualizarItem,
} from '../repositories/itensRepo';

function paraNumero(v: string): number | undefined {
  const t = v.trim().replace(',', '.');
  if (!t) return undefined;
  const n = Number(t);
  return Number.isNaN(n) ? undefined : n;
}

export function ItemForm() {
  const { id: listaId, itemId } = useParams<{ id: string; itemId?: string }>();
  const navigate = useNavigate();
  const editando = Boolean(itemId);

  const lista = useLiveQuery(() => (listaId ? db.listas.get(listaId) : undefined), [listaId]);
  const meta = lista ? metaDoTipo(lista.tipo) : null;
  const usaPreco = meta?.usaPreco ?? true;

  // Estado do formulário
  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descricao, setDescricao] = useState('');
  const [quantidade, setQuantidade] = useState('1');
  const [unidade, setUnidade] = useState<Unidade>('un');
  const [prioridade, setPrioridade] = useState<Prioridade>('Média');
  const [precoMin, setPrecoMin] = useState('');
  const [precoMedio, setPrecoMedio] = useState('');
  const [precoIdeal, setPrecoIdeal] = useState('');
  const [precoPago, setPrecoPago] = useState('');
  const [observacoes, setObservacoes] = useState('');

  const [sugNomes, setSugNomes] = useState<string[]>([]);
  const [sugCats, setSugCats] = useState<string[]>([]);
  const [salvando, setSalvando] = useState(false);

  // Carrega sugestões e, se editando, os dados do item.
  useEffect(() => {
    nomesFrequentes().then(setSugNomes);
    categoriasUsadas().then(setSugCats);
  }, []);

  useEffect(() => {
    if (!itemId) return;
    obterItem(itemId).then((it) => {
      if (!it) return;
      setNome(it.nome);
      setCategoria(it.categoria ?? '');
      setDescricao(it.descricao ?? '');
      setQuantidade(String(it.quantidade));
      setUnidade(it.unidade);
      setPrioridade(it.prioridade);
      setPrecoMin(it.precoMin != null ? String(it.precoMin) : '');
      setPrecoMedio(it.precoMedio != null ? String(it.precoMedio) : '');
      setPrecoIdeal(it.precoIdeal != null ? String(it.precoIdeal) : '');
      setPrecoPago(it.precoPago != null ? String(it.precoPago) : '');
      setObservacoes(it.observacoes ?? '');
    });
  }, [itemId]);

  const podeSalvar = nome.trim().length > 0 && !salvando;

  async function salvar(adicionarOutro: boolean) {
    if (!listaId || !podeSalvar) return;
    setSalvando(true);
    const dados = {
      nome,
      categoria: categoria.trim() || undefined,
      descricao: descricao.trim() || undefined,
      quantidade: paraNumero(quantidade) ?? 1,
      unidade,
      prioridade,
      precoMin: usaPreco ? paraNumero(precoMin) : undefined,
      precoMedio: usaPreco ? paraNumero(precoMedio) : undefined,
      precoIdeal: usaPreco ? paraNumero(precoIdeal) : undefined,
      precoPago: paraNumero(precoPago),
      observacoes: observacoes.trim() || undefined,
    };

    try {
      if (editando && itemId) {
        await atualizarItem(itemId, dados);
      } else {
        await criarItem(listaId, dados);
      }
    } finally {
      setSalvando(false);
    }

    if (adicionarOutro && !editando) {
      // Mantém categoria/prioridade/unidade, limpa nome e preços.
      setNome('');
      setDescricao('');
      setPrecoPago('');
      setObservacoes('');
      nomesFrequentes().then(setSugNomes);
      (document.getElementById('campo-nome') as HTMLInputElement | null)?.focus();
    } else {
      navigate(`/lista/${listaId}`);
    }
  }

  if (lista === undefined) {
    return (
      <div className="flex h-screen items-center justify-center text-muted">
        Carregando…
      </div>
    );
  }

  const cor = meta?.cor ?? '#8B5CF6';

  return (
    <div className="flex min-h-full flex-col">
      <header
        className="pt-safe flex items-center gap-3 px-4 pb-4"
        style={{ backgroundColor: cor }}
      >
        <button
          type="button"
          aria-label="Voltar"
          onClick={() => navigate(`/lista/${listaId}`)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-black/20 text-white active:scale-90"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-white">
          {editando ? 'Editar item' : 'Novo item'}
        </h1>
      </header>

      <main className="pb-safe flex-1 space-y-4 px-4 py-5">
        {/* Nome */}
        <Campo rotulo="Nome do item">
          <input
            id="campo-nome"
            list="sug-nomes"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex.: Arroz, Geladeira…"
            autoFocus={!editando}
            className="input"
          />
          <datalist id="sug-nomes">
            {sugNomes.map((n) => (
              <option key={n} value={n} />
            ))}
          </datalist>
        </Campo>

        {/* Quantidade + Unidade */}
        <div className="flex gap-3">
          <Campo rotulo="Quantidade" className="flex-1">
            <input
              value={quantidade}
              onChange={(e) => setQuantidade(e.target.value)}
              inputMode="decimal"
              className="input"
            />
          </Campo>
          <Campo rotulo="Unidade" className="flex-1">
            <select
              value={unidade}
              onChange={(e) => setUnidade(e.target.value as Unidade)}
              className="input"
            >
              {UNIDADES.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </Campo>
        </div>

        {/* Categoria */}
        <Campo rotulo="Categoria">
          <input
            list="sug-cats"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            placeholder="Ex.: Cozinha, Hortifruti…"
            className="input"
          />
          <datalist id="sug-cats">
            {sugCats.map((c) => (
              <option key={c} value={c} />
            ))}
          </datalist>
        </Campo>

        {/* Descrição */}
        <Campo rotulo="Descrição (opcional)">
          <input
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Ex.: Vidro, uso diário…"
            className="input"
          />
        </Campo>

        {/* Prioridade */}
        <Campo rotulo="Prioridade">
          <div className="flex gap-2">
            {PRIORIDADES.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPrioridade(p)}
                className={`flex-1 rounded-xl py-2.5 text-sm font-semibold transition ${
                  prioridade === p
                    ? 'text-white'
                    : 'bg-surface-2 text-muted'
                }`}
                style={prioridade === p ? { backgroundColor: cor } : undefined}
              >
                {p}
              </button>
            ))}
          </div>
        </Campo>

        {/* Faixa de preço (só se o tipo usar) */}
        {usaPreco && (
          <div className="rounded-2xl border border-line bg-surface p-3">
            <p className="mb-2 text-sm font-semibold text-muted">
              Faixa de preço planejada
            </p>
            <div className="flex gap-3">
              <Campo rotulo="Mín." className="flex-1">
                <input
                  value={precoMin}
                  onChange={(e) => setPrecoMin(e.target.value)}
                  inputMode="decimal"
                  placeholder="R$"
                  className="input"
                />
              </Campo>
              <Campo rotulo="Médio" className="flex-1">
                <input
                  value={precoMedio}
                  onChange={(e) => setPrecoMedio(e.target.value)}
                  inputMode="decimal"
                  placeholder="R$"
                  className="input"
                />
              </Campo>
              <Campo rotulo="Ideal" className="flex-1">
                <input
                  value={precoIdeal}
                  onChange={(e) => setPrecoIdeal(e.target.value)}
                  inputMode="decimal"
                  placeholder="R$"
                  className="input"
                />
              </Campo>
            </div>
          </div>
        )}

        {/* Valor gasto (real) — normalmente preenchido ao marcar como comprado */}
        <Campo rotulo="Valor gasto (total, opcional)">
          <input
            value={precoPago}
            onChange={(e) => setPrecoPago(e.target.value)}
            inputMode="decimal"
            placeholder="Você também informa isso ao comprar"
            className="input"
          />
        </Campo>

        {/* Observações */}
        <Campo rotulo="Observações (opcional)">
          <textarea
            value={observacoes}
            onChange={(e) => setObservacoes(e.target.value)}
            rows={2}
            className="input resize-none"
          />
        </Campo>

        {/* Ações */}
        <div className="space-y-2 pt-2">
          <button
            type="button"
            disabled={!podeSalvar}
            onClick={() => salvar(false)}
            className="w-full rounded-xl py-3.5 font-bold text-white transition active:scale-95 disabled:opacity-40"
            style={{ backgroundColor: cor }}
          >
            {editando ? 'Salvar alterações' : 'Salvar item'}
          </button>
          {!editando && (
            <button
              type="button"
              disabled={!podeSalvar}
              onClick={() => salvar(true)}
              className="w-full rounded-xl border border-line-strong py-3 font-semibold text-fg transition active:scale-95 disabled:opacity-40"
            >
              Salvar e adicionar outro
            </button>
          )}
        </div>
      </main>

      {/* Foco dos inputs desta tela usa a cor da categoria (base .input vem do index.css). */}
      <style>{`
        main .input:focus { border-color: ${cor}; }
      `}</style>
    </div>
  );
}

function Campo({
  rotulo,
  children,
  className,
}: {
  rotulo: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-1 block text-sm font-medium text-muted">{rotulo}</label>
      {children}
    </div>
  );
}
