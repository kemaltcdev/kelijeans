import { useState, useEffect, useCallback, useRef } from 'react';

export interface RecentlyViewedProduct {
  id: string;
  name: string;
  price: string;
  image: string;
  hoverImage: string;
  badge: string | null;
}

const STORAGE_KEY = 'keli-jeans-recently-viewed';
const MAX_ITEMS = 8;

function load(): RecentlyViewedProduct[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function save(items: RecentlyViewedProduct[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function useRecentlyViewed() {
  const [products, setProducts] = useState<RecentlyViewedProduct[]>(load);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) { isFirstRender.current = false; return; }
    save(products);
  }, [products]);

  const trackProduct = useCallback((product: RecentlyViewedProduct) => {
    setProducts(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, MAX_ITEMS);
    });
  }, []);

  return { products, trackProduct };
}
