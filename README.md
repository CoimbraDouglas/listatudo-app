<div align="center">

# ListaTudo 🛒

**Suas listas de compras, offline, na palma da mão.**

Um PWA colorido, rápido e **100% offline** para organizar compras de mudança
(móveis, eletrodomésticos, utensílios/enxoval) e compras recorrentes de
mercado e sacolão — com orçamento, progresso e faixas de preço.

### 🌐 [**Acessar o app →** coimbradouglas.github.io/listatudo-app](https://coimbradouglas.github.io/listatudo-app/)

Abra no celular, toque em **Compartilhar → Adicionar à Tela de Início** e use como app nativo.

![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38BDF8?logo=tailwindcss&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-offline-5A0FC8?logo=pwa&logoColor=white)

</div>

## 📱 O app em execução

<table>
  <tr>
    <td align="center" width="33%">
      <img src="docs/screenshots/home-light.png" alt="Home no tema claro" width="240"><br>
      <sub><b>Home</b> · tema claro</sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/screenshots/detail-light.png" alt="Detalhe da lista" width="240"><br>
      <sub><b>Detalhe da lista</b> · orçamento, itens e prioridades</sub>
    </td>
    <td align="center" width="33%">
      <img src="docs/screenshots/home-dark.png" alt="Home no tema escuro" width="240"><br>
      <sub><b>Home</b> · tema escuro (automático)</sub>
    </td>
  </tr>
</table>

## ✨ Destaques

- 📴 **Offline-first de verdade** — dados no IndexedDB do aparelho; app shell em precache (funciona sem internet).
- 📲 **Instalável (PWA)** — vira ícone na tela inicial do iPhone/Android, abre em tela cheia.
- 👆 **Gestos** — deslize um item para a **direita = comprado**, para a **esquerda = excluir**.
- 💰 **Orçamento & progresso** — gasto planejado × real vs. orçamento, com barra e alerta de estouro.
- 🎨 **Design system claro + escuro** — troca automática conforme o tema do sistema.
- 🔒 **Privado por padrão** — suas listas nunca saem do seu dispositivo.

## 🎨 Design system

Sistema visual **Flat / touch-first** com **tokens semânticos** (claro + escuro
pareados, troca automática via `prefers-color-scheme`):

| | |
|---|---|
| **Marca** | Verde-fresco `#059669` + acento âmbar `#D97706` |
| **Tipografia** | **Rubik** (títulos) · **Nunito Sans** (corpo) — empacotadas via `@fontsource`, offline |
| **Cores por lista** | Móveis (índigo), Eletro (ciano), Utensílios (rosa), Mercado (verde), Sacolão (laranja), Livre (roxo) |
| **Acessibilidade** | Contraste AA, foco visível para teclado, `prefers-reduced-motion`, alvos de toque ≥ 44px |

Os tokens ficam em [`src/index.css`](src/index.css) e são expostos como utilitários
no Tailwind (`bg-bg`, `text-fg`, `bg-primary-btn`, `text-muted`…).

## 🛠️ Stack

- **React 18 + TypeScript** (estrito) + **Vite 5**
- **Tailwind CSS 3** (mobile-first, toque-first)
- **Dexie.js** (IndexedDB) — persistência local, fonte da verdade
- **vite-plugin-pwa** (Workbox) — manifest + service worker (offline + instalável)
- **React Router** · **Zustand** (preferências em localStorage) · **lucide-react** (ícones)
- **SheetJS (xlsx)** — importar/exportar planilha (Fase 2)

## 🚀 Rodar localmente

```bash
cd app
npm install
npm run dev
```

Abra o endereço que o Vite mostrar (ex.: `http://localhost:5173/listatudo-app/`).
No primeiro boot o app se popula com dados de exemplo (**seed**) — só quando o banco
está vazio, então nunca duplica. Para testar no iPhone na mesma rede Wi-Fi, use o
endereço **Network** (o servidor sobe com `host: true`).

## 📦 Build & Deploy (GitHub Pages)

```bash
npm run build     # gera dist/ (app + service worker + 404.html + .nojekyll)
npm run preview   # serve o build localmente para testar o PWA
npm run deploy    # build + publica a pasta dist/ no branch gh-pages
```

O deploy usa o pacote [`gh-pages`](https://www.npmjs.com/package/gh-pages) e publica em
**https://coimbradouglas.github.io/listatudo-app/**.

<details>
<summary>Notas de configuração para o subcaminho do Pages</summary>

- `base: '/listatudo-app/'` no `vite.config.ts` e `basename` no `BrowserRouter`.
- `scripts/postbuild.mjs` gera `dist/404.html` (fallback de rotas SPA — GitHub Pages não tem rewrite de servidor) e `dist/.nojekyll`.
- Assets referenciados por `import.meta.env.BASE_URL` para funcionarem no subcaminho.
- O PWA exige **HTTPS** para instalar/funcionar offline (o Pages já serve por HTTPS; `localhost` também vale para testes).

</details>

## 📲 Instalar no iPhone

1. Abra o [app publicado](https://coimbradouglas.github.io/listatudo-app/) no **Safari**.
2. Toque em **Compartilhar** (ícone de seta pra cima).
3. Escolha **Adicionar à Tela de Início**.
4. Pronto — abre em tela cheia e funciona **offline**.

Há um passo a passo dentro do app em **Configurações → Instalar no iPhone**, e uma
dica aparece automaticamente na primeira abertura no Safari.

## 🗂️ Estrutura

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
  index.css      # tokens do design system (claro + escuro)
public/          # ícones do PWA + logo (favicon.svg, pwa-192/512, logo-listatudo)
scripts/         # postbuild.mjs (404.html + .nojekyll para o GitHub Pages)
docs/            # screenshots do README
```

## ✅ Funcionalidades (Fase 0 + Fase 1)

- ✅ PWA instalável e **100% offline** (app shell em precache).
- ✅ Múltiplas listas com **tipo e cor característica**.
- ✅ CRUD de listas e itens; **agrupamento por categoria** (headers colapsáveis).
- ✅ **Marcar como comprado** por toque **ou gestos** (direita = comprado, esquerda = excluir).
- ✅ **Barra de orçamento** (planejado × real) com alerta de estouro.
- ✅ Home com **progresso ("0/12")** e gasto por lista.
- ✅ Filtros (só faltam / por categoria) e ordenação (manual, prioridade, nome).
- ✅ Duplicar lista, reiniciar (desmarca tudo), arquivar, excluir.
- ✅ Configurações: comportamento de comprados, **exportar/importar backup (JSON)**, tutorial iPhone.
- ✅ **Design system claro + escuro** com troca automática.

## 🔭 Próximas fases

- **Fase 2:** importar `.xlsx`/`.csv` (SheetJS), modelos/templates, exportar planilha.
- **Fase 3:** sincronização/backup em nuvem, "modo compra", busca global, exportar PDF.

---

<div align="center">
Feito em português 🇧🇷 · moeda e datas em pt-BR (R$)
</div>
