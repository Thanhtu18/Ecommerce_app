import React, { useRef } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useCart } from '../contexts/CartContext';
import { useAnimationContext } from '../contexts/AnimationContext';
import { IconSymbol } from './ui/icon-symbol';
import { useRouter } from 'expo-router';

export const HeaderCartIcon = () => {
  const { items } = useCart();
  const { setCartTarget } = useAnimationContext();
  const iconRef = useRef<View>(null);
  const router = useRouter();

  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  const measurePosition = () => {
    if (iconRef.current) {
      iconRef.current.measure((x, y, width, height, pageX, pageY) => {
        if (pageX > 0 || pageY > 0) {
          setCartTarget({ x: pageX, y: pageY, width, height });
        }
      });
    }
  };

  return (
    <Pressable style={styles.container} onPress={() => router.push('/cart')}>
      <View ref={iconRef} onLayout={measurePosition} collapsable={false}>
        <IconSymbol name="bag" size={28} color="#000" />
      </View>
      {totalQuantity > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{totalQuantity}</Text>
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    marginRight: 15,
    padding: 5,
  },
  badge: {
    position: 'absolute',
    right: 0,
    top: 0,
    backgroundColor: '#E53935',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
