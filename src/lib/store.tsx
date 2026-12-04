import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { cartCount, totalsFor } from "./data";
import type { CartLine, FarmId, ProductId } from "./data";

export type OrderDetails = {
  farm: FarmId;
  produce: ProductId;
  qty: number;
  name: string;
  phone: string;
  address: string;
  coords?: { lat: number; lng: number };
};

export type Order = {
  id: string;
  createdAt: number;
  lines: CartLine[];
  subtotal: number;
  commission: number;
  total: number;
  window: number;
  status: number;
  details?: OrderDetails;
};

type StoreValue = {
  cart: CartLine[];
  cartCount: number;
  totals: { subtotal: number; commission: number; total: number };
  orders: Order[];
  lastOrder: Order | null;
  toast: string | null;
  notify: (message: string) => void;
  add: (id: ProductId, qty?: number) => void;
  setQty: (id: ProductId, qty: number) => void;
  remove: (id: ProductId) => void;
  clear: () => void;
  qtyOf: (id: ProductId) => number;
  placeOrder: (
    windowIndex: number,
    selection?: { id: ProductId; qty: number },
    details?: OrderDetails,
  ) => Order;
};

const StoreContext = createContext<StoreValue | null>(null);

const CART_KEY = "harvest-demo:cart";
const ORDERS_KEY = "harvest-demo:orders";

const readJson = <T,>(key: string, fallback: T): T => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

const writeJson = (key: string, value: unknown) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode — holat sessiya ichida qoladi */
  }
};

const makeOrderId = (count: number): string =>
  `HV-${String(1200 + count * 7 + Math.floor(Math.random() * 90)).padStart(4, "0")}`;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => readJson(CART_KEY, []));
  const [orders, setOrders] = useState<Order[]>(() => readJson(ORDERS_KEY, []));
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    writeJson(CART_KEY, cart);
  }, [cart]);

  useEffect(() => {
    writeJson(ORDERS_KEY, orders);
  }, [orders]);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  useEffect(
    () => () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    },
    [],
  );

  const add = useCallback(
    (id: ProductId, quantity = 1) => {
      setCart((current) => {
        const existing = current.find((line) => line.id === id);
        if (existing) {
          return current.map((line) =>
            line.id === id ? { ...line, qty: line.qty + quantity } : line,
          );
        }
        return [...current, { id, qty: quantity }];
      });
    },
    [],
  );

  const setQty = useCallback((id: ProductId, quantity: number) => {
    setCart((current) => {
      if (quantity <= 0) return current.filter((line) => line.id !== id);
      return current.map((line) =>
        line.id === id ? { ...line, qty: Math.min(quantity, 99) } : line,
      );
    });
  }, []);

  const remove = useCallback((id: ProductId) => {
    setCart((current) => current.filter((line) => line.id !== id));
  }, []);

  const clear = useCallback(() => setCart([]), []);

  const qtyOf = useCallback(
    (id: ProductId) => cart.find((line) => line.id === id)?.qty ?? 0,
    [cart],
  );

  const placeOrder = useCallback(
    (
      windowIndex: number,
      selection?: { id: ProductId; qty: number },
      details?: OrderDetails,
    ) => {
      // Mijoz tanlagan mahsulot va miqdor savatga shu yerda qo'shiladi.
      const lines = selection
        ? cart.some((line) => line.id === selection.id)
          ? cart.map((line) =>
              line.id === selection.id ? { ...line, qty: selection.qty } : { ...line },
            )
          : [...cart, { id: selection.id, qty: selection.qty }]
        : cart.map((line) => ({ ...line }));
      const totals = totalsFor(lines);
      const order: Order = {
        id: makeOrderId(orders.length),
        createdAt: Date.now(),
        lines,
        details,
        subtotal: totals.subtotal,
        commission: totals.commission,
        total: totals.total,
        window: windowIndex,
        status: 0,
      };
      setOrders((current) => [order, ...current]);
      setCart([]);
      return order;
    },
    [cart, orders.length],
  );

  // Demo: eng yangi buyurtma holati o'zi oldinga siljiydi.
  useEffect(() => {
    const timer = window.setInterval(() => {
      setOrders((current) => {
        let advanced = false;
        const next = current.map((order) => {
          if (!advanced && order.status < 3) {
            advanced = true;
            return { ...order, status: order.status + 1 };
          }
          return order;
        });
        return advanced ? next : current;
      });
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  const lastOrder = orders[0] ?? null;

  const value = useMemo<StoreValue>(
    () => ({
      cart,
      cartCount: cartCount(cart),
      totals: totalsFor(cart),
      orders,
      lastOrder,
      toast,
      notify,
      add,
      setQty,
      remove,
      clear,
      qtyOf,
      placeOrder,
    }),
    [cart, orders, lastOrder, toast, notify, add, setQty, remove, clear, qtyOf, placeOrder],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore() StoreProvider ichida ishlatilishi kerak.");
  }
  return context;
}
