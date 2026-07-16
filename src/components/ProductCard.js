import React from 'react';
import { Pressable, View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, shadow } from '../core/theme';
import { getProductImage } from '../assets/imageMap';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, onPress }) {
  const { addToCart } = useCart();

  const handleQuickAdd = () => {
    addToCart(product, 1);
  };

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.imageWrap}>
        <Image source={getProductImage(product.image)} style={styles.image} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {product.name}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {product.description}
        </Text>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>{Number(product.price).toFixed(2)} DT</Text>

          {product.available && (
            <Pressable
              onPress={handleQuickAdd}
              hitSlop={8}
              style={({ pressed }) => [
                styles.addButton,
                pressed && styles.addButtonPressed,
              ]}
            >
              <Ionicons name="add" size={18} color={colors.textDark} />
            </Pressable>
          )}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    overflow: 'hidden',
    height: 108,
    borderWidth: 1.5,
    borderColor: colors.border,
    ...shadow.soft,
  },
  pressed: {
    opacity: 0.85,
  },
  imageWrap: {
    width: 108,
    height: 108,
    padding: spacing.xs,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: radius.md,
  },
  info: {
    flex: 1,
    padding: spacing.sm + 4,
    justifyContent: 'center',
  },
  name: {
    fontWeight: '700',
    fontSize: 15,
    color: colors.textDark,
  },
  description: {
    color: colors.textGrey,
    fontSize: 12,
    marginTop: 2,
  },
  price: {
    fontWeight: '800',
    fontSize: 14,
    color: colors.textDark,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  addButton: {
    width: 30,
    height: 30,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.button,
  },
  addButtonPressed: {
    opacity: 0.8,
  },
});
