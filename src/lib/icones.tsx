import {
  Sofa,
  Refrigerator,
  Utensils,
  ShoppingCart,
  Carrot,
  ShoppingBag,
  List,
  type LucideIcon,
} from 'lucide-react';

// Registro de ícones permitidos, referenciados por chave (string) — mantém tipagem segura
// e evita depender de nomes dinâmicos do lucide.
export const ICONES: Record<string, LucideIcon> = {
  sofa: Sofa,
  eletro: Refrigerator,
  utensilios: Utensils,
  mercado: ShoppingCart,
  sacolao: Carrot,
  livre: ShoppingBag,
  lista: List,
};

export function IconeLista({
  chave,
  className,
  size = 22,
}: {
  chave: string;
  className?: string;
  size?: number;
}) {
  const Icone = ICONES[chave] ?? List;
  return <Icone className={className} size={size} />;
}
