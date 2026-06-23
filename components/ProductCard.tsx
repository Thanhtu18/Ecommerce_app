import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Product } from '../services/api';
import { IconSymbol } from './ui/icon-symbol';
import { useCart } from '../contexts/CartContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { useRouter } from 'expo-router';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const router = useRouter();

  const handlePress = () => {
    router.push({ pathname: '/product/[id]', params: { id: product.id } });
  };

  return (
    <Pressable style={styles.card} onPress={handlePress}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
        <Pressable 
          style={styles.favoriteButton} 
          onPress={() => toggleFavorite(product)}
        >
          <IconSymbol name={isFavorite(product.id) ? "heart.fill" : "heart"} size={20} color={isFavorite(product.id) ? "#E53935" : "#666"} />
        </Pressable>
      </View>
      
      <View style={styles.infoContainer}>
        <Text style={styles.category} numberOfLines={1}>
          {product.category.toUpperCase()}
        </Text>
        <View style={styles.ratingRow}>
          <IconSymbol name="star.fill" size={14} color="#FFB300" />
          <Text style={styles.ratingText}>
            {product.rating.rate} <Text style={styles.ratingCount}>({product.rating.count})</Text>
          </Text>
        </View>
        <Text style={styles.title} numberOfLines={1}>
          {product.title}
        </Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 12,
    margin: 8,
    width: '45%', // To fit 2 in a row approximately
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  imageContainer: {
    height: 150,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#FFF',
    borderRadius: 20,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  infoContainer: {
    gap: 4,
  },
  category: {
    fontSize: 10,
    color: '#888',
    fontWeight: '600',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333',
  },
  ratingCount: {
    color: '#888',
    fontWeight: 'normal',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#E53935',
    marginTop: 2,
  },
});
