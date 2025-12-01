import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { setBookPrice } from '../lib/setBookPrice';

interface BookPriceContextType {
  getPrice: (bookId: number) => number;
  setPrice: (bookId: number, price: number) => void;
  prices: Map<number, number>;
}

const BookPriceContext = createContext<BookPriceContextType | undefined>(undefined);

export function BookPriceProvider({ children }: { children: ReactNode }) {
  const [prices, setPrices] = useState<Map<number, number>>(new Map());

  const getPrice = useCallback((bookId: number): number => {
    if (prices.has(bookId)) {
      return prices.get(bookId)!;
    }
    // Generate a new price if not exists
    const newPrice = setBookPrice();
    setPrices(prev => new Map(prev).set(bookId, newPrice));
    return newPrice;
  }, [prices]);

  const setPrice = useCallback((bookId: number, price: number) => {
    setPrices(prev => new Map(prev).set(bookId, price));
  }, []);

  return (
    <BookPriceContext.Provider value={{ getPrice, setPrice, prices }}>
      {children}
    </BookPriceContext.Provider>
  );
}

export function useBookPrice() {
  const context = useContext(BookPriceContext);
  if (context === undefined) {
    throw new Error('useBookPrice must be used within a BookPriceProvider');
  }
  return context;
}
