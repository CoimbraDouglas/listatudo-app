import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ChevronLeft,
  MoreVertical,
  ChevronDown,
  Copy,
  RotateCcw,
  Archive,
  ArchiveRestore,
  Trash2,
  Pencil,
  ArrowUpDown,
  Filter,
} from 'lucide-react';
import { useItens, useLista } from '../hooks/useDados';
import { metaDoTipo } from '../lib/tipos';
import { IconeLista } from '../lib/icones';
import { resumirLista } from '../lib/calculos';
import { BarraOrcamento } from '../components/BarraOrcamento';
import { ItemRow } from '../components/ItemRow';
import { Fab } from '../components/Fab';
import { EstadoVazio } from '../components/EstadoVazio';
import { BottomSheet } from '../components/BottomSheet';
import { useUIStore } from '../store/uiStore';
import {
  desmarcarComprado,
  excluirItem,
  marcarComprado,
} from '../repositories/itensRepo';
import { RegistrarCompra } from '../components/RegistrarCompra';
import {
  arquivarLista,
  atualizarLista,
  duplicarLista,
  excluirLista,
  reiniciarLista,
} from '../repositories/listasRepo';
import type { Item, Prioridade } from '../models/types';

type Ordenacao = 'manual' | 'prioridade' | 'nome';

const PESO_PRIORIDADE: Record<Prioridade, number> = { Alta: 0, Média: 1, Baixa: 2 };

export function ListaDetalhe() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const lista = useLista(id);
  const itens = useItens(id);
  const comportamento = useUIStore((s) => s.comportamentoComprado);

  const [menuAberto, setMenuAberto] = useState(false);
  const [editAberto, setEditAberto] = useState(false);
  const [itemParaComprar, setItemParaComprar] = useState<Item | null>(null);
  const [modoGasto, setModoGasto] = useState<'planejado' | 'real'>('planejado');
  const [ordenacao, setOrdenacao] = useState<Ordenacao>('manual');
  const [soFaltam, setSoFaltam] = useState(comportamento === 'somem');
  const [categoriasFechadas, setCategoriasFechadas] = useState<Set<string>>(new Set());
  const [catFiltro, setCatFiltro] = useState<string | null>(null);

  // form de edição da lista
  const [editNome, setEditNome] = useState('');
  const [editOrcamento, setEditOrcamento] = useState('');

  const meta = lista ? metaDoTipo(lista.tipo) : null;
  const resumo = resumirLista(itens ?? []);
  const temReal = resumo.gastoReal > 0;
  const gastoExibido = modoGasto === 'real' ? resumo.gastoReal : resumo.gastoPlanejado;

  const categorias = useMemo(() => {
    const set = new Set<string>();
    for (const it of itens ?? []) set.add(it.categoria ?? 'Geral');
    return [...set].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }, [itens]);

  // Aplica filtros + ordenação e agrupa por categoria.
  const grupos = useMemo(() => {
    let lista2 = [...(itens ?? [])];
    if (soFaltam) lista2 = lista2.filter((it) => !it.comprado);
    if (catFiltro) lista2 = lista2.filter((it) => (it.categoria ?? 'Geral') === catFiltro);

    const ordenar = (a: Item, b: Item) => {
      // comprados sempre para o fim quando comportamento = 'fim'
      if (comportamento === 'fim' && a.comprado !== b.comprado) {
        return a.comprado ? 1 : -1;
      }
      if (ordenacao === 'prioridade') {
        return PESO_PRIORIDADE[a.prioridade] - PESO_PRIORIDADE[b.prioridade];
      }
      if (ordenacao === 'nome') {
        return a.nome.localeCompare(b.nome, 'pt-BR');
      }
      return a.ordem - b.ordem;
    };

    const mapa = new Map<string, Item[]>();
    for (const it of lista2) {
      const cat = it.categoria ?? 'Geral';
      const arr = mapa.get(cat) ?? [];
      arr.push(it);
      mapa.set(cat, arr);
    }
    return [...mapa.entries()]
      .sort((a, b) => a[0].localeCompare(b[0], 'pt-BR'))
      .map(([cat, arr]) => ({ categoria: cat, itens: arr.sort(ordenar) }));
  }, [itens, soFaltam, catFiltro, ordenacao, comportamento]);

  if (lista === undefined || itens === undefined) {
    return (
      <div className="flex h-screen items-center justify-center text-muted">
        Carregando…
      </div>
    );
  }
  if (lista === null || !lista || !meta) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 text-muted">
        <p>Lista não encontrada.</p>
        <button
          onClick={() => navigate('/')}
          className="rounded-full bg-primary-btn px-5 py-2 font-semibold text-white"
        >
          Voltar
        </button>
      </div>
    );
  }

  const alternarCategoria = (cat: string) => {
    setCategoriasFechadas((prev) => {
      const nova = new Set(prev);
      if (nova.has(cat)) nova.delete(cat);
      else nova.add(cat);
      return nova;
    });
  };

  const abrirEdicao = () => {
    setEditNome(lista.nome);
    setEditOrcamento(lista.orcamento != null ? String(lista.orcamento) : '');
    setMenuAberto(false);
    setEditAberto(true);
  };

  const salvarEdicao = async () => {
    const orc = editOrcamento.trim() ? Number(editOrcamento.replace(',', '.')) : undefined;
    await atualizarLista(lista.id, {
      nome: editNome.trim() || lista.nome,
      orcamento: orc != null && !Number.isNaN(orc) ? orc : undefined,
    });
    setEditAberto(false);
  };

  return (
    <div className="flex min-h-full flex-col">
      {/* Header colorido */}
      <header
        className="pt-safe px-4 pb-4"
        style={{
          background: `linear-gradient(135deg, ${meta.gradiente[0]}, ${meta.gradiente[1]})`,
        }}
      >
        <div className="flex items-center justify-between">
          <button
            type="button"
            aria-label="Voltar"
            onClick={() => navigate('/')}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/20 text-white active:scale-90"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            type="button"
            aria-label="Opções"
            onClick={() => setMenuAberto(true)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-black/20 text-white active:scale-90"
          >
            <MoreVertical size={22} />
          </button>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/25 text-white">
            <IconeLista chave={lista.icone} size={26} />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-extrabold text-white">
              {lista.nome}
            </h1>
            <p className="text-sm font-medium text-white/80">
              {meta.label} · {resumo.comprados}/{resumo.total} comprados
            </p>
          </div>
        </div>

        <div className="mt-4">
          <BarraOrcamento
            gasto={gastoExibido}
            orcamento={lista.orcamento}
            modo={modoGasto}
            temReal={temReal}
            onToggleModo={() =>
              setModoGasto((m) => (m === 'planejado' ? 'real' : 'planejado'))
            }
          />
        </div>
      </header>

      {/* Toolbar de filtros/ordenação */}
      {itens.length > 0 && (
        <div className="sticky top-0 z-10 border-b border-line bg-bg/90 backdrop-blur">
          <div className="flex items-center gap-2 px-4 py-2">
            <button
              type="button"
              onClick={() => setSoFaltam((v) => !v)}
              className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                soFaltam
                  ? 'bg-primary-btn text-white'
                  : 'bg-surface text-muted'
              }`}
            >
              <Filter size={14} /> Só faltam
            </button>
            <button
              type="button"
              onClick={() =>
                setOrdenacao((o) =>
                  o === 'manual' ? 'prioridade' : o === 'prioridade' ? 'nome' : 'manual',
                )
              }
              className="flex items-center gap-1 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-muted transition"
            >
              <ArrowUpDown size={14} />
              {ordenacao === 'manual'
                ? 'Manual'
                : ordenacao === 'prioridade'
                  ? 'Prioridade'
                  : 'Nome'}
            </button>
          </div>

          {/* Chips de categoria */}
          {categorias.length > 1 && (
            <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-2">
              <button
                type="button"
                onClick={() => setCatFiltro(null)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
                  catFiltro === null
                    ? 'bg-primary-btn text-white'
                    : 'bg-surface text-muted'
                }`}
              >
                Todas
              </button>
              {categorias.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCatFiltro(cat)}
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition ${
                    catFiltro === cat
                      ? 'bg-primary-btn text-white'
                      : 'bg-surface text-muted'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Itens agrupados por categoria */}
      <main className="pb-safe-fab flex-1 px-4 pt-3">
        {itens.length === 0 ? (
          <EstadoVazio
            emoji="📝"
            titulo="Lista vazia"
            descricao="Adicione o primeiro item usando o botão +."
            acao={
              <button
                type="button"
                onClick={() => navigate(`/lista/${lista.id}/item/novo`)}
                className="rounded-full px-6 py-3 font-semibold text-white active:scale-95"
                style={{ backgroundColor: meta.cor }}
              >
                + Adicionar item
              </button>
            }
          />
        ) : grupos.length === 0 ? (
          <p className="py-10 text-center text-sm text-muted">
            Nenhum item com esses filtros. 🎉
          </p>
        ) : (
          <div className="space-y-4">
            {grupos.map((grupo) => {
              const fechada = categoriasFechadas.has(grupo.categoria);
              const compradosNoGrupo = grupo.itens.filter((i) => i.comprado).length;
              return (
                <section key={grupo.categoria}>
                  <button
                    type="button"
                    onClick={() => alternarCategoria(grupo.categoria)}
                    className="mb-2 flex w-full items-center gap-2 px-1"
                  >
                    <span className="text-sm font-bold uppercase tracking-wide text-muted">
                      {grupo.categoria}
                    </span>
                    <span className="text-xs text-subtle">
                      {compradosNoGrupo}/{grupo.itens.length}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`ml-auto text-subtle transition-transform ${
                        fechada ? '-rotate-90' : ''
                      }`}
                    />
                  </button>
                  {!fechada && (
                    <div className="space-y-2">
                      {grupo.itens.map((item) => (
                        <ItemRow
                          key={item.id}
                          item={item}
                          usaPreco={meta.usaPreco}
                          onToggle={() =>
                            item.comprado
                              ? desmarcarComprado(item.id)
                              : setItemParaComprar(item)
                          }
                          onExcluir={() => excluirItem(item.id)}
                          onEditar={() =>
                            navigate(`/lista/${lista.id}/item/${item.id}`)
                          }
                        />
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </main>

      <Fab
        onClick={() => navigate(`/lista/${lista.id}/item/novo`)}
        label="Adicionar item"
        cor={meta.cor}
      />

      {/* Menu de opções da lista */}
      <BottomSheet aberto={menuAberto} onFechar={() => setMenuAberto(false)} titulo="Opções da lista">
        <div className="space-y-1">
          <BotaoMenu icone={<Pencil size={20} />} onClick={abrirEdicao}>
            Editar (nome e orçamento)
          </BotaoMenu>
          <BotaoMenu
            icone={<Copy size={20} />}
            onClick={async () => {
              const nova = await duplicarLista(lista.id);
              setMenuAberto(false);
              if (nova) navigate(`/lista/${nova.id}`);
            }}
          >
            Duplicar lista
          </BotaoMenu>
          <BotaoMenu
            icone={<RotateCcw size={20} />}
            onClick={async () => {
              if (confirm('Desmarcar todos os itens desta lista?')) {
                await reiniciarLista(lista.id);
              }
              setMenuAberto(false);
            }}
          >
            Reiniciar (desmarcar tudo)
          </BotaoMenu>
          <BotaoMenu
            icone={lista.arquivada ? <ArchiveRestore size={20} /> : <Archive size={20} />}
            onClick={async () => {
              await arquivarLista(lista.id, !lista.arquivada);
              setMenuAberto(false);
            }}
          >
            {lista.arquivada ? 'Desarquivar' : 'Arquivar'}
          </BotaoMenu>
          <BotaoMenu
            icone={<Trash2 size={20} />}
            perigo
            onClick={async () => {
              if (confirm(`Excluir a lista "${lista.nome}" e todos os itens?`)) {
                await excluirLista(lista.id);
                navigate('/');
              }
            }}
          >
            Excluir lista
          </BotaoMenu>
        </div>
      </BottomSheet>

      {/* Editar lista */}
      <BottomSheet aberto={editAberto} onFechar={() => setEditAberto(false)} titulo="Editar lista">
        <label className="mb-1 block text-sm font-medium text-muted">Nome</label>
        <input
          value={editNome}
          onChange={(e) => setEditNome(e.target.value)}
          className="input mb-4"
        />
        <label className="mb-1 block text-sm font-medium text-muted">
          Orçamento (opcional)
        </label>
        <input
          value={editOrcamento}
          onChange={(e) => setEditOrcamento(e.target.value)}
          inputMode="decimal"
          placeholder="Ex.: 2000"
          className="input mb-5"
        />
        <button
          type="button"
          onClick={salvarEdicao}
          className="w-full rounded-xl bg-primary-btn py-3 font-semibold text-white transition active:scale-95"
        >
          Salvar
        </button>
      </BottomSheet>

      {/* Registrar valor gasto ao marcar como comprado */}
      <RegistrarCompra
        item={itemParaComprar}
        cor={meta.cor}
        onConfirmar={async (precoPago) => {
          if (itemParaComprar) await marcarComprado(itemParaComprar.id, precoPago);
          setItemParaComprar(null);
        }}
        onCancelar={() => setItemParaComprar(null)}
      />
    </div>
  );
}

function BotaoMenu({
  icone,
  children,
  onClick,
  perigo,
}: {
  icone: React.ReactNode;
  children: React.ReactNode;
  onClick: () => void;
  perigo?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left font-medium transition active:bg-press ${
        perigo ? 'text-danger' : 'text-fg'
      }`}
    >
      <span className={perigo ? 'text-danger' : 'text-muted'}>{icone}</span>
      {children}
    </button>
  );
}
