import React, { useEffect } from 'react';
import { View, Image, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { useAnimationContext, FlyingItem } from '../contexts/AnimationContext';

const AnimatedImage = Animated.createAnimatedComponent(Image);

const FlyingItemAnimation = ({ item }: { item: FlyingItem }) => {
  const { cartTarget, removeFlyingItem } = useAnimationContext();

  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(
      1,
      {
        duration: 800,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      },
      () => {
        runOnJS(removeFlyingItem)(item.id);
      }
    );
  }, [item.id, progress, removeFlyingItem]);

  const animatedStyle = useAnimatedStyle(() => {
    if (!cartTarget) return {};

    const currentX = item.start.x + (cartTarget.x - item.start.x) * progress.value;
    const currentY = item.start.y + (cartTarget.y - item.start.y) * progress.value;
    
    // Scale down from 1 to 0.2
    const currentScale = 1 - 0.8 * progress.value;
    // Fade out slightly at the end
    const currentOpacity = 1 - 0.5 * progress.value;

    return {
      transform: [
        { translateX: currentX },
        { translateY: currentY },
        { scale: currentScale },
      ],
      opacity: currentOpacity,
      width: item.start.width,
      height: item.start.height,
      position: 'absolute',
      left: 0,
      top: 0,
      zIndex: 9999,
    };
  });

  return (
    <AnimatedImage
      source={{ uri: item.uri }}
      style={animatedStyle}
      resizeMode="contain"
    />
  );
};

export const FlyingImageOverlay = () => {
  const { flyingItems } = useAnimationContext();

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {flyingItems.map((item) => (
        <FlyingItemAnimation key={item.id} item={item} />
      ))}
    </View>
  );
};
