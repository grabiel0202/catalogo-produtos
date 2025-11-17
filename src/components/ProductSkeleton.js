import React from 'react';
import { View, StyleSheet } from 'react-native';

const ProductSkeleton = () => {
  return (
    <View style={styles.skeletonCard}>
      <View style={styles.skeletonImage} />
      <View style={styles.skeletonContent}>
        <View style={styles.skeletonTitle} />
        <View style={styles.skeletonPrice} />
        <View style={styles.skeletonCategory} />
        <View style={styles.skeletonButton} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  skeletonCard: {
    flexDirection: 'row',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 10,
    marginVertical: 5,
    marginHorizontal: 10,
  },
  skeletonImage: {
    width: 80,
    height: 80,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
  },
  skeletonContent: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'space-between',
  },
  skeletonTitle: {
    height: 16,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 8,
    width: '90%',
  },
  skeletonPrice: {
    height: 20,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 6,
    width: '40%',
  },
  skeletonCategory: {
    height: 14,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 8,
    width: '60%',
  },
  skeletonButton: {
    height: 24,
    backgroundColor: '#e0e0e0',
    borderRadius: 6,
    width: '70%',
  },
});

export default ProductSkeleton;