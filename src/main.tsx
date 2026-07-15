import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
// Fontes empacotadas (offline-first): Rubik nos títulos, Nunito Sans no corpo.
import '@fontsource-variable/rubik';
import '@fontsource-variable/nunito-sans';
import './index.css';
import { seedSeVazio } from './db/seed';

// Popula o banco com os dados da planilha no primeiro boot (só se estiver vazio).
seedSeVazio().catch((e) => console.error('Falha ao semear banco:', e));

// basename = base do Vite (ex.: "/listatudo-app") p/ funcionar em subcaminho no GitHub Pages.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
