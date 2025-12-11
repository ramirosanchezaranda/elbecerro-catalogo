import { useState, useCallback, useMemo } from 'react';
import { Product, CartItem, CartState, UseCartReturn } from '../types';

const STORAGE_KEY = 'elbecerro_cart';

function loadCartFromStorage(): CartItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveCartToStorage(items: CartItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Error saving cart:', error);
  }
}

export function useCart(): UseCartReturn {
  const [items, setItems] = useState<CartItem[]>(loadCartFromStorage);

  const cart = useMemo((): CartState => {
    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    return { items, total, itemCount };
  }, [items]);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.product.id === product.id);
      let newItems: CartItem[];

      if (existingIndex >= 0) {
        newItems = [...prevItems];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + quantity,
        };
      } else {
        newItems = [...prevItems, { product, quantity }];
      }

      saveCartToStorage(newItems);
      return newItems;
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setItems((prevItems) => {
      const newItems = prevItems.filter((item) => item.product.id !== productId);
      saveCartToStorage(newItems);
      return newItems;
    });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) return;
    
    setItems((prevItems) => {
      const newItems = prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      saveCartToStorage(newItems);
      return newItems;
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const getWhatsAppMessage = useCallback((): string => {
    if (items.length === 0) return '';

    let message = '🥩 *Pedido El Becerro Premium*\n\n';
    
    items.forEach((item) => {
      message += `• ${item.product.name}\n`;
      message += `  Cantidad: ${item.quantity}kg\n`;
      message += `  Precio: $${(item.product.price * item.quantity).toLocaleString('es-AR')}\n\n`;
    });

    message += `*Total: $${cart.total.toLocaleString('es-AR')}*\n\n`;
    message += '¡Gracias por tu pedido! 🙌';

    return encodeURIComponent(message);
  }, [items, cart.total]);

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getWhatsAppMessage,
  };
}
