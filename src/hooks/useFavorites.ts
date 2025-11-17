import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { firestore } from '../services/firebase';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Carrega favoritos do Firestore
  const loadFavorites = async () => {
    try {
      setLoading(true);
      const favoritesData = await firestore.getFavorites();
      setFavorites(favoritesData);
    } catch (error) {
      console.error('Erro ao carregar favoritos:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToFavorites = async (product: any) => {
    try {
      setLoading(true);
      
      // Verifica se já é favorito
      const isAlreadyFavorite = favorites.some(fav => fav.id === product.id);
      
      if (isAlreadyFavorite) {
        Alert.alert('ℹ️ Já está nos favoritos', `${product.title} já está na sua lista de favoritos`);
        return;
      }

      // Adiciona aos favoritos
      await firestore.addToFavorites(product);
      Alert.alert('❤️ Adicionado', `${product.title} foi adicionado aos favoritos`);
      await loadFavorites();
    } catch (error) {
      console.error('Erro ao adicionar favorito:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromFavorites = async (productId: number) => {
    try {
      setLoading(true);
      await firestore.removeFromFavorites(productId);
      await loadFavorites();
    } catch (error) {
      console.error('Erro ao remover favorito:', error);
    } finally {
      setLoading(false);
    }
  };

  const isFavorite = (productId: number) => {
    return favorites.some(item => item.id === productId);
  };

  const clearFavorites = async () => {
    try {
      setLoading(true);
      await firestore.clearFavorites();
      await loadFavorites();
    } catch (error) {
      console.error('Erro ao limpar favoritos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    clearFavorites,
    favoritesCount: favorites.length,
    loading,
  };
};