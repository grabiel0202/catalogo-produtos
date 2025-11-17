import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, Text, Image, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView, Alert 
} from 'react-native';
import { addToFavorites, removeFromFavorites, isProductFavorite } from '../services/database';

const ProductDetailScreen = ({ product, onClose }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  const checkIfFavorite = useCallback(async () => {
    try {
      const favorite = await isProductFavorite(product.id);
      setIsFavorite(favorite);
    } catch (error) {
      console.error('Erro ao verificar favoritos:', error);
    }
  }, [product.id]);

  useEffect(() => {
    checkIfFavorite();
  }, [checkIfFavorite]);

  const handleFavoritePress = async () => {
    if (loading) return;
    
    setLoading(true);
    try {
      if (isFavorite) {
        const success = await removeFromFavorites(product.id);
        if (success) {
          setIsFavorite(false);
          Alert.alert('Removido dos favoritos!');
        }
      } else {
        const success = await addToFavorites(product);
        if (success) {
          setIsFavorite(true);
          Alert.alert('Adicionado aos favoritos! ❤️');
        }
      }
    } catch (error) {
      console.error('Erro ao atualizar favoritos:', error);
      Alert.alert('Erro', 'Não foi possível atualizar os favoritos');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose} style={styles.backButton}>
          <Text style={styles.backText}>← Voltar</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalhes</Text>
        <TouchableOpacity onPress={handleFavoritePress} disabled={loading}>
          <Text style={styles.favoriteButton}>
            {isFavorite ? '❤️' : '🤍'} {loading ? '...' : ''}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView}>
        <Image 
          source={{ uri: product.image }} 
          style={styles.productImage}
          resizeMode="contain"
        />
        
        <View style={styles.details}>
          <Text style={styles.title}>{product.title}</Text>
          
          <View style={styles.priceRating}>
            <Text style={styles.price}>${product.price}</Text>
            <View style={styles.rating}>
              <Text style={styles.ratingText}>
                ⭐ {product.rating?.rate} ({product.rating?.count} reviews)
              </Text>
            </View>
          </View>
          
          <View style={styles.category}>
            <Text style={styles.categoryLabel}>Categoria:</Text>
            <Text style={styles.categoryText}>{product.category}</Text>
          </View>
          
          <Text style={styles.descriptionTitle}>Descrição:</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#f8f9fa',
  },
  backButton: {
    padding: 5,
  },
  backText: {
    fontSize: 16,
    color: '#007bff',
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  favoriteButton: {
    fontSize: 20,
    padding: 5,
  },
  scrollView: {
    flex: 1,
  },
  productImage: {
    width: '100%',
    height: 300,
    backgroundColor: '#f8f9fa',
  },
  details: {
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
    lineHeight: 24,
  },
  priceRating: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2ecc71',
  },
  rating: {
    backgroundColor: '#fff3cd',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  ratingText: {
    fontSize: 14,
    color: '#856404',
    fontWeight: '500',
  },
  category: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    padding: 10,
    backgroundColor: '#e9ecef',
    borderRadius: 8,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#495057',
    marginRight: 5,
  },
  categoryText: {
    fontSize: 14,
    color: '#495057',
    textTransform: 'capitalize',
  },
  descriptionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#555',
    textAlign: 'left',
  },
});

export default ProductDetailScreen;