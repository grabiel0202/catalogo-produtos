import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native';

const ProductCard = ({ product, onPress, onAddToCart }) => {
  const getOptimizedImageUrl = (url) => {
    if (url.includes('fakestoreapi.com')) {
      // Reduz ainda mais o tamanho para mobile
      return url
        .replace('._AC_SL1500_.', '._AC_SL200_.')
        .replace('.jpg', '_200x200.jpg');
    }
    return url;
  };

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Impede a navegação para detalhes
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image 
        source={{ 
          uri: getOptimizedImageUrl(product.image),
          cache: 'force-cache' // Força cache para performance
        }} 
        style={styles.image}
        resizeMode="contain"
        blurRadius={0.5} // Pequeno blur durante carregamento
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {product.title}
        </Text>
        <Text style={styles.price}>${product.price}</Text>
        <Text style={styles.category}>{product.category}</Text>
        
        {/* Botão de adicionar ao carrinho */}
        <TouchableOpacity 
          style={styles.addToCartButton}
          onPress={handleAddToCart}
        >
          <Text style={styles.addToCartText}>+ Adicionar ao Carrinho</Text>
        </TouchableOpacity>
        
        <Text style={styles.clickHint}>👉 Toque no card para ver detalhes</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 10,
    marginVertical: 5,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: 80,
    height: 80,
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2ecc71',
  },
  category: {
    fontSize: 12,
    color: '#666',
    textTransform: 'capitalize',
    marginTop: 5,
  },
  addToCartButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginTop: 8,
    marginBottom: 5,
  },
  addToCartText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  clickHint: {
    fontSize: 10,
    color: '#007bff',
    fontStyle: 'italic',
  },
});

export default ProductCard;