# ListaTudo 🛒

App pessoal de **listas de compras**, **offline-first**, feito para rodar no iPhone como **PWA** (instala na tela de início, sem App Store). Móveis, eletrodomésticos, utensílios/enxoval e compras recorrentes (mercado e sacolão) — tudo em um app colorido, rápido e que funciona sem internet.

## Stack

- **React 18 + TypeScript + Vite**
- **Tailwind CSS** (mobile-first, toque-first)
- **Dexie.js** (IndexedDB) — persistência local, fonte da verdade dos dados
- **vite-plugin-pwa** (Workbox) — manifest + service worker (offline + instalável no iOS)
- **React Router** — navegação
- **Zustand** — estado/preferências de UI (persistidas em localStorage)
- **SheetJS (xlsx)** — importar/exportar planilha (Fase 2)
- **lucide-react** — ícones

## Como rodar (desenvolvimento)

```bash
cd app
npm install
npm run dev
```

Abra o endereço que aparecer (ex.: `http://localhost:5173`). No primeiro boot, o app se popula com os dados da planilha real ("Itens Básicos", "Móveis" e "Eletrodomésticos") — o **seed** só roda quando o banco está vazio, então nunca duplica.

> Para testar no iPhone na mesma rede Wi-Fi, use o endereço "Network" que o Vite mostra (o servidor já sobe com `host: true`).

## Como buildar / publicar

```bash
npm run build      # gera a pasta dist/ (app + service worker)
npm run preview    # serve o build localmente para testar o PWA
```

O conteúdo de `dist/` pode ser hospedado em qualquer host estático (Netlify, Vercel, GitHub Pages, etc.). O PWA precisa de **HTTPS** para instalar/funcionar offline no iPhone (localhost também funciona para testes).

## Como instalar no iPhone

1. Abra o app publicado (HTTPS) no **Safari**.
2. Toque em **Compartilhar** (ícone de seta pra cima).
3. Escolha **Adicionar à Tela de Início**.
4. Pronto — abre em tela cheia e funciona **offline**.

Há um atalho com esse passo a passo dentro do app em **Configurações → Instalar no iPhone**, e uma dica aparece automaticamente na primeira abertura no Safari.

## Estrutura

```
src/
  db/            # Dexie: schema (db.ts) e seed inicial (seed.ts)
  models/        # tipos TypeScript (Lista, Item, enums)
  repositories/  # CRUD que a UI chama (listasRepo, itensRepo)
  store/         # estado de UI/preferências (Zustand, persistido)
  hooks/         # hooks reativos (useLiveQuery -> useDados)
  lib/           # helpers (format, cálculos, tipos/cores, ícones, backup)
  components/    # componentes reutilizáveis (ItemRow, BarraOrcamento, ...)
  screens/       # telas (Home, ListaDetalhe, ItemForm, NovaLista, Config)
  App.tsx, main.tsx, index.css
public/          # ícones do PWA (favicon.svg, pwa-192/512, apple-touch)
```

## Funcionalidades (Fase 0 + Fase 1)

- ✅ PWA instalável e **100% offline** (app shell em precache).
- ✅ Múltiplas listas com **tipo e cor característica** (móveis, eletro, utensílios, mercado, sacolão, livre).
- ✅ CRUD de listas e itens; **agrupamento por categoria** (headers colapsáveis).
- ✅ **Marcar como comprado** com um toque **ou gestos**: deslize para a **direita** = comprado, para a **esquerda** = excluir.
- ✅ **Barra de orçamento** (gasto planejado × orçamento) com alternância planejado/real.
- ✅ Home com **progresso ("12/30")** e gasto por lista.
- ✅ Filtros (só faltam / por categoria) e ordenação (manual, prioridade, nome).
- ✅ Duplicar lista, reiniciar (desmarca tudo), arquivar, excluir.
- ✅ Configurações: comportamento de comprados, **exportar/importar backup (JSON)**, tutorial iPhone.
- ✅ **Seed** a partir da planilha real, sem duplicar.

## Próximas fases

- **Fase 2:** importar `.xlsx`/`.csv` (SheetJS), modelos/templates, exportar planilha, toggle planejado × real mais rico.
- **Fase 3:** sincronização/backup em nuvem (Supabase/Firebase), autocomplete de itens frequentes avançado, "modo compra", busca global, exportar PDF.

---

Feito em português 🇧🇷 · moeda e datas em pt-BR (R$).
