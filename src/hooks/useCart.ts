import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { firestore } from '../services/firebase';

interface CartItem {
  id: string;
  product: any;
  quantity: number;
}

export const useCart = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const loadCart = async () => {
    try {
      setLoading(true);
      const cartData = await firestore.getCart();
      setCartItems(cartData as CartItem[]);
    } catch (error) {
      console.error('Erro ao carregar carrinho:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (product: any) => {
    try {
      setLoading(true);
      const existingItem = cartItems.find(item => item.product.id === product.id);
      
      if (existingItem) {
        await firestore.updateCartItem(existingItem.id, existingItem.quantity + 1);
      } else {
        await firestore.addToCart(product);
        Alert.alert('✅ Adicionado', `${product.title} foi adicionado ao carrinho`);
      }
      
      await loadCart();
    } catch (error) {
      console.error('Erro ao adicionar ao carrinho:', error);
      Alert.alert('❌ Erro', 'Não foi possível adicionar ao carrinho');
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId: number) => {
    try {
      setLoading(true);
      const itemToRemove = cartItems.find(item => item.product.id === productId);
      if (itemToRemove) {
        await firestore.removeFromCart(itemToRemove.id);
        await loadCart();
      }
    } catch (error) {
      console.error('Erro ao remover do carrinho:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId: number, quantity: number) => {
    try {
      if (quantity <= 0) {
        await removeFromCart(productId);
        return;
      }
      const itemToUpdate = cartItems.find(item => item.product.id === productId);
      if (itemToUpdate) {
        await firestore.updateCartItem(itemToUpdate.id, quantity);
        await loadCart();
      }
    } catch (error) {
      console.error('Erro ao atualizar quantidade:', error);
    }
  };

  const clearCart = async () => {
    try {
      setLoading(true);
      await firestore.clearCart();
      await loadCart();
    } catch (error) {
      console.error('Erro ao limpar carrinho:', error);
    } finally {
      setLoading(false);
    }
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + (item.product.price * item.quantity), 0);

  useEffect(() => {
    loadCart();
  }, []);

  return {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartTotal,
    loading,
  };
};