import { Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './screens/Home';
import { ListaDetalhe } from './screens/ListaDetalhe';
import { NovaLista } from './screens/NovaLista';
import { ItemForm } from './screens/ItemForm';
import { Config } from './screens/Config';

export default function App() {
  return (
    // Moldura mobile-first: centraliza e limita a largura tipo iPhone.
    <div className="mx-auto flex min-h-full w-full max-w-md flex-col bg-bg text-fg">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lista/nova" element={<NovaLista />} />
        <Route path="/lista/:id" element={<ListaDetalhe />} />
        <Route path="/lista/:id/item/novo" element={<ItemForm />} />
        <Route path="/lista/:id/item/:itemId" element={<ItemForm />} />
        <Route path="/config" element={<Config />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
