import React, { useState, useCallback, useMemo } from 'react';
import { 
  View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator 
} from 'react-native';
import { useFetchProducts } from '../hooks/useFetchProducts';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

const HomeScreen = ({ onLogout, onProductPress, onFavoritesPress }) => {
  const { products, loading, error } = useFetchProducts();
  const [loadingMore, setLoadingMore] = useState(false);

  // Simula carregamento de mais itens
  const loadMoreProducts = useCallback(() => {
    if (loadingMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      setLoadingMore(false);
    }, 1000);
  }, [loadingMore]);

  const renderFooter = useCallback(() => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color="#007bff" />
        <Text style={styles.footerText}>Carregando mais produtos...</Text>
      </View>
    );
  }, [loadingMore]);

  const memoizedProducts = useMemo(() => products, [products]);

  const handleProductPress = (product) => {
    if (onProductPress) {
      onProductPress(product);
    }
  };

  // Função para abrir tela de favoritos
  const handleFavoritesPress = () => {
    if (onFavoritesPress) {
      onFavoritesPress();
    }
  };

  if (loading) return <Loader />;

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Erro: {error}</Text>
        <Text style={styles.errorSubtitle}>Verifique sua conexão com a internet</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📦 Catálogo ({products.length})</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity onPress={handleFavoritesPress} style={styles.favoritesButton}>
            <Text style={styles.favoritesButtonText}>❤️ Favoritos</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onLogout}>
            <Text style={styles.logoutButton}>Sair</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={memoizedProducts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard 
            product={item} 
            onPress={() => handleProductPress(item)}
          />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        onEndReached={loadMoreProducts}
        onEndReachedThreshold={0.1}
        ListFooterComponent={renderFooter}
        initialNumToRender={8}
        maxToRenderPerBatch={5}
        windowSize={5}
        removeClippedSubviews={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  favoritesButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#fff0f0',
    borderRadius: 6,
  },
  favoritesButtonText: {
    fontSize: 14,
    color: '#dc3545',
    fontWeight: 'bold',
  },
  logoutButton: {
    fontSize: 16,
    color: '#dc3545',
    fontWeight: 'bold',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  error: {
    color: 'red',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  errorSubtitle: {
    color: '#666',
    fontSize: 14,
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: 20,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerText: {
    marginLeft: 10,
    color: '#666',
    fontSize: 14,
  },
});

export default HomeScreen;