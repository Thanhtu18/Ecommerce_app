import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, ScrollView, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { api, Product } from '../../services/api';
import { useCart } from '../../contexts/CartContext';
import { useFavorites } from '../../contexts/FavoritesContext';
import { useAnimationContext } from '../../contexts/AnimationContext';
import { IconSymbol } from '../../components/ui/icon-symbol';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('#1E293B');
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { triggerFlyAnimation } = useAnimationContext();
  const imageRef = React.useRef<View>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await api.getProduct(Number(id));
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  if (loading || !product) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#1E293B" />
      </View>
    );
  }

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor);
    router.push('/cart');
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer} ref={imageRef} collapsable={false}>
          <Image source={{ uri: product.image }} style={styles.image} resizeMode="contain" />
        </View>

        <View style={styles.detailsContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.brand} numberOfLines={1}>{product.category.toUpperCase()}</Text>
            <View style={styles.ratingContainer}>
              <IconSymbol name="star.fill" size={16} color="#FFB300" />
              <Text style={styles.ratingText}>
                {product.rating.rate} <Text style={styles.ratingCount}>({product.rating.count})</Text>
              </Text>
            </View>
          </View>

          <View style={styles.titleRow}>
            <Text style={styles.title}>{product.title}</Text>
            <TouchableOpacity onPress={() => toggleFavorite(product)} style={styles.detailFavoriteBtn}>
              <IconSymbol name={isFavorite(product.id) ? "heart.fill" : "heart"} size={28} color={isFavorite(product.id) ? "#E53935" : "#666"} />
            </TouchableOpacity>
          </View>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>
          
          <Text style={styles.description}>{product.description}</Text>

          {/* Fake Options (Color / Size) for UI matching */}
          <View style={styles.optionsRow}>
            <View>
              <Text style={styles.optionLabel}>Colors</Text>
              <View style={styles.colorOptions}>
                <TouchableOpacity 
                  style={[styles.colorCircle, { backgroundColor: '#1E293B' }, selectedColor === '#1E293B' && styles.colorCircleActive]} 
                  onPress={() => setSelectedColor('#1E293B')}
                />
                <TouchableOpacity 
                  style={[styles.colorCircle, { backgroundColor: '#1976D2' }, selectedColor === '#1976D2' && styles.colorCircleActive]} 
                  onPress={() => setSelectedColor('#1976D2')}
                />
                <TouchableOpacity 
                  style={[styles.colorCircle, { backgroundColor: '#B0BEC5' }, selectedColor === '#B0BEC5' && styles.colorCircleActive]} 
                  onPress={() => setSelectedColor('#B0BEC5')}
                />
              </View>
            </View>
            <View>
              <Text style={styles.optionLabel}>Size</Text>
              <View style={styles.sizeOptions}>
                <TouchableOpacity 
                  style={[styles.sizeCircle, selectedSize === 'S' && styles.sizeCircleActive]}
                  onPress={() => setSelectedSize('S')}
                >
                  <Text style={[styles.sizeText, selectedSize === 'S' && styles.sizeTextActive]}>S</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.sizeCircle, selectedSize === 'M' && styles.sizeCircleActive]}
                  onPress={() => setSelectedSize('M')}
                >
                  <Text style={[styles.sizeText, selectedSize === 'M' && styles.sizeTextActive]}>M</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.sizeCircle, selectedSize === 'L' && styles.sizeCircleActive]}
                  onPress={() => setSelectedSize('L')}
                >
                  <Text style={[styles.sizeText, selectedSize === 'L' && styles.sizeTextActive]}>L</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity 
          style={styles.cartButton} 
          onPress={() => {
            if (imageRef.current) {
              imageRef.current.measure((x, y, width, height, pageX, pageY) => {
                triggerFlyAnimation(product.image, { x: pageX, y: pageY, width, height });
              });
            }
            addToCart(product, selectedSize, selectedColor);
          }}
        >
          <IconSymbol name="bag" size={20} color="#1E293B" />
          <Text style={styles.cartButtonText}>ADD TO CART</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyButton} onPress={handleBuyNow}>
          <Text style={styles.buyButtonText}>BUY NOW</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF',
  },
  imageContainer: {
    height: 350,
    backgroundColor: '#F8F9FA',
    padding: 20,
    borderBottomRightRadius: 30,
    borderBottomLeftRadius: 30,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  detailsContainer: {
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  brand: {
    fontSize: 12,
    color: '#888',
    fontWeight: 'bold',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  ratingCount: {
    color: '#888',
    fontWeight: 'normal',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#1A1A1A',
    flex: 1,
    marginRight: 10,
  },
  detailFavoriteBtn: {
    padding: 4,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#E53935',
    marginBottom: 16,
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 22,
    marginBottom: 20,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  optionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  colorOptions: {
    flexDirection: 'row',
    gap: 10,
  },
  colorCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  colorCircleActive: {
    borderWidth: 2,
    borderColor: '#E53935',
  },
  sizeOptions: {
    flexDirection: 'row',
    gap: 10,
  },
  sizeCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sizeCircleActive: {
    backgroundColor: '#1E293B',
    borderColor: '#1E293B',
  },
  sizeText: {
    fontSize: 12,
    color: '#333',
    fontWeight: '600',
  },
  sizeTextActive: {
    color: '#FFF',
  },
  bottomBar: {
    flexDirection: 'row',
    padding: 16,
    paddingBottom: 30,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    gap: 12,
  },
  cartButton: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1E293B',
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,
  },
  cartButtonText: {
    color: '#1E293B',
    fontWeight: 'bold',
    fontSize: 14,
  },
  buyButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingVertical: 14,
    borderRadius: 8,
  },
  buyButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
