import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { findProduct, MAX_QTY_PER_ITEM, shippingFor, type Product } from '../data/products';

type CartMap = Record<number, number>; // productId -> Menge
export interface CartLine { product: Product; qty: number }

interface CartValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (id: number, qty?: number) => void;
  setQty: (id: number, qty: number) => void;
  remove: (id: number) => void;
  clear: () => void;
}

const STORAGE_KEY = 'merasya-cart';
const CartContext = createContext<CartValue | null>(null);

function load(): CartMap {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') as CartMap;
    // Nur noch existierende Produkte behalten
    return Object.fromEntries(Object.entries(raw).filter(([id, q]) => findProduct(Number(id)) && q > 0));
  } catch {
    return {};
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartMap>(load);
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* z. B. privater Modus – Warenkorb bleibt dann nur bis zum Neuladen */
    }
  }, [cart]);

  const setQty = useCallback((id: number, qty: number) => {
    setCart((c) => {
      const next = { ...c };
      const q = Math.min(MAX_QTY_PER_ITEM, Math.max(0, Math.floor(qty)));
      if (q === 0) delete next[id];
      else next[id] = q;
      return next;
    });
  }, []);

  const add = useCallback((id: number, qty = 1) => {
    setCart((c) => ({ ...c, [id]: Math.min(MAX_QTY_PER_ITEM, (c[id] || 0) + qty) }));
  }, []);

  const value = useMemo<CartValue>(() => {
    const lines = Object.entries(cart)
      .map(([id, qty]) => ({ product: findProduct(Number(id))!, qty }))
      .filter((l) => l.product);
    const subtotal = lines.reduce((s, l) => s + l.product.price * l.qty, 0);
    const shipping = shippingFor(subtotal);
    return {
      lines,
      count: lines.reduce((s, l) => s + l.qty, 0),
      subtotal,
      shipping,
      total: subtotal + shipping,
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      add,
      setQty,
      remove: (id) => setQty(id, 0),
      clear: () => setCart({}),
    };
  }, [cart, isOpen, add, setQty]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart muss innerhalb von <CartProvider> verwendet werden');
  return ctx;
}
