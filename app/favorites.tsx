import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert
} from 'react-native';
import { useRouter } from 'expo-router';
import { useFavorites } from '../src/hooks/useFavorites';
import ProductCard from '../src/components/ProductCard';

export default function FavoritesScreen() {
  const { favorites, removeFromFavorites, clearFavorites, favoritesCount } = useFavorites();
  const router = useRouter();

  const handleProductPress = (product: any) => {
    router.push({
      pathname: '/product-detail',
      params: { 
        product: JSON.stringify(product)
      }
    });
  };

  const handleRemoveFavorite = (product: any) => {
    Alert.alert(
      'Remover dos favoritos',
      `Deseja remover ${product.title} dos favoritos?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Remover', 
          style: 'destructive',
          onPress: () => removeFromFavorites(product.id)
        }
      ]
    );
  };

  if (favoritesCount === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.backButton}>← Voltar</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Favoritos</Text>
          <View style={{ width: 50 }} />
        </View>
        
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>🤍</Text>
          <Text style={styles.emptyTitle}>Nenhum favorito</Text>
          <Text style={styles.emptySubtitle}>Adicione produtos aos favoritos para ver aqui</Text>
          <TouchableOpacity 
            style={styles.continueShoppingButton}
            onPress={() => router.push('/products')}
          >
            <Text style={styles.continueShoppingText}>Explorar Produtos</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Favoritos ({favoritesCount})</Text>
        <TouchableOpacity onPress={clearFavorites}>
          <Text style={styles.clearButton}>Limpar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={favorites}
        renderItem={({ item }) => (
          <View style={styles.favoriteItem}>
            <ProductCard 
              product={item.product}
              onPress={() => handleProductPress(item.product)}
            />
            <TouchableOpacity 
              style={styles.removeButton}
              onPress={() => handleRemoveFavorite(item.product)}
            >
              <Text style={styles.removeButtonText}>🗑️ Remover</Text>
            </TouchableOpacity>
          </View>
        )}
        keyExtractor={(item) => item.product.id.toString()}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    fontSize: 16,
    color: '#007bff',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  clearButton: {
    fontSize: 14,
    color: '#dc3545',
    fontWeight: 'bold',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  continueShoppingButton: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 8,
  },
  continueShoppingText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  favoriteItem: {
    marginBottom: 10,
  },
  removeButton: {
    backgroundColor: '#dc3545',
    padding: 10,
    alignItems: 'center',
    marginHorizontal: 10,
    borderRadius: 8,
    marginTop: 5,
  },
  removeButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: 20,
  },
});