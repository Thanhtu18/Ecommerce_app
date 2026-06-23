import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

import { AuthProvider } from '@/contexts/AuthContext';
import { CartProvider } from '@/contexts/CartContext';
import { FavoritesProvider } from '@/contexts/FavoritesContext';
import { AnimationProvider } from '@/contexts/AnimationContext';
import { FlyingImageOverlay } from '@/components/FlyingImageOverlay';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <FavoritesProvider>
        <CartProvider>
          <AnimationProvider>
            <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
              <Stack>
                <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
                <Stack.Screen name="cart" options={{ title: 'Cart' }} />
                <Stack.Screen name="checkout" options={{ title: 'Checkout' }} />
                <Stack.Screen name="product/[id]" options={{ title: 'Product Detail' }} />
              </Stack>
              <StatusBar style="auto" />
              <FlyingImageOverlay />
            </ThemeProvider>
          </AnimationProvider>
        </CartProvider>
      </FavoritesProvider>
    </AuthProvider>
  );
}
