import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const ProductCard = ({ product, onPress, onAddToCart }) => {
  const getOptimizedImageUrl = (url) => {
    if (url.includes('fakestoreapi.com')) {
      // Converte para WebP e reduz tamanho para melhor performance
      return url
        .replace('https://fakestoreapi.com/img/', 'https://fakestoreapi.com/img/')
        .replace('.jpg', '.webp') // Converte para WebP - melhor compressão
        .replace('._AC_SL1500_.', '._AC_SL400_.') // Reduz qualidade
        + '?width=400&height=400&format=webp'; // Parâmetros de otimização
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
        resizeMode="cover" // Mais performático que 'contain'
        fadeDuration={300} // Transição suave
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
    borderRadius: 4,
  },
  info: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#1a1a1a', // Melhor contraste para acessibilidade
    lineHeight: 18,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2ecc71',
    marginBottom: 4,
  },
  category: {
    fontSize: 12,
    color: '#666666', // Melhor contraste
    textTransform: 'capitalize',
    marginBottom: 8,
  },
  addToCartButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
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