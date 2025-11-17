import { useState, useEffect } from 'react';
import { Alert } from 'react-native';

export interface FavoriteItem {
  product: any;
}

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  const addToFavorites = (product: any) => {
    setFavorites(prev => {
      const existingItem = prev.find(item => item.product.id === product.id);
      
      if (existingItem) {
        Alert.alert('ℹ️ Já está nos favoritos', `${product.title} já está na sua lista de favoritos`);
        return prev;
      }
      
      Alert.alert('❤️ Adicionado', `${product.title} foi adicionado aos favoritos`);
      return [...prev, { product }];
    });
  };

  const removeFromFavorites = (productId: number) => {
    setFavorites(prev => prev.filter(item => item.product.id !== productId));
  };

  const isFavorite = (productId: number) => {
    return favorites.some(item => item.product.id === productId);
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    clearFavorites,
    favoritesCount: favorites.length,
  };
};