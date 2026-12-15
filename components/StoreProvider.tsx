'use client';

import React, {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
} from 'react';
import type { Product } from '@/lib/catalog';

export interface BagItem {
  id: string;
  productSlug: string;
  title: string;
  category: string;
  price: number;
  size: string;
  customInitials?: string;
  quantity: number;
  imageSrc: string;
  imageAlt: string;
  imageCrop?: { yMin: number; yMax: number };
}

interface StoreContextValue {
  items: BagItem[];
  totalCount: number;
  subtotal: number;
  isBagOpen: boolean;
  toastMessage: string | null;
  openBag: () => void;
  closeBag: () => void;
  addToBag: (product: Product, size: string, customInitials?: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearBag: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);
const STORAGE_KEY = 'hop_bag_v1';
const EMPTY_ITEMS: BagItem[] = [];

const bagListeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedItems: BagItem[] = EMPTY_ITEMS;

function readBagSnapshot(): BagItem[] {
  if (typeof window === 'undefined') return EMPTY_ITEMS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedItems;
    cachedRaw = raw;
    if (!raw) {
      cachedItems = EMPTY_ITEMS;
      return cachedItems;
    }
    const parsed = JSON.parse(raw);
    cachedItems = Array.isArray(parsed) ? parsed : EMPTY_ITEMS;
    return cachedItems;
  } catch {
    return EMPTY_ITEMS;
  }
}

function writeBagSnapshot(nextItems: BagItem[]) {
  cachedItems = nextItems;
  const serialized = JSON.stringify(nextItems);
  cachedRaw = serialized;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Ignore storage write errors in restricted contexts
    }
  }
  bagListeners.forEach((listener) => listener());
}

function subscribeBag(listener: () => void) {
  bagListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      listener();
    }
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', onStorage);
  }
  return () => {
    bagListeners.delete(listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', onStorage);
    }
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeBag,
    readBagSnapshot,
    () => EMPTY_ITEMS
  );
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const addToBag = (
    product: Product,
    size: string,
    customInitials?: string
  ) => {
    const cleanInitials = customInitials?.trim() || '';
    const itemId = `${product.slug}__${size}__${cleanInitials.toLowerCase()}`;
    const leadImage = product.images[0];
    const current = readBagSnapshot();
    const existing = current.find((i) => i.id === itemId);

    const next = existing
      ? current.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity + 1 } : i
        )
      : [
          ...current,
          {
            id: itemId,
            productSlug: product.slug,
            title: product.title,
            category: product.category,
            price: product.price,
            size,
            customInitials: cleanInitials || undefined,
            quantity: 1,
            imageSrc: leadImage.src,
            imageAlt: leadImage.alt,
            imageCrop: leadImage.crop,
          },
        ];

    writeBagSnapshot(next);
    showToast(`Added ${product.title} (${size}) to your bag`);
    setIsBagOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    const next = readBagSnapshot()
      .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
      .filter((i) => i.quantity > 0);
    writeBagSnapshot(next);
  };

  const removeItem = (id: string) => {
    const next = readBagSnapshot().filter((i) => i.id !== id);
    writeBagSnapshot(next);
  };

  const clearBag = () => {
    writeBagSnapshot([]);
  };

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        items,
        totalCount,
        subtotal,
        isBagOpen,
        toastMessage,
        openBag: () => setIsBagOpen(true),
        closeBag: () => setIsBagOpen(false),
        addToBag,
        updateQuantity,
        removeItem,
        clearBag,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
