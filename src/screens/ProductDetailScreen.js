import React, { useState } from 'react';
import { View, Text, Image, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getProductImage } from '../assets/imageMap';
import { useCart } from '../context/CartContext';
import AppHeader from '../components/AppHeader';
import { colors, radius, spacing } from '../core/theme';

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    navigation.navigate('Cart');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader navigation={navigation} title={product.name} showBack />
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: spacing.xl }}>
      <Image source={getProductImage(product.image)} style={styles.image} />
      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>{Number(product.price).toFixed(2)} DT</Text>
        </View>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>
          {product.description || 'Aucune description disponible.'}
        </Text>

        {!product.available && (
          <View style={styles.unavailableBadge}>
            <Text style={styles.unavailableText}>
              Ce plat est actuellement indisponible
            </Text>
          </View>
        )}

        {product.available && (
          <>
            <View style={styles.qtySelector}>
              <Pressable
                style={styles.qtyButton}
                onPress={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                <Ionicons name="remove" size={18} color={colors.secondary} />
              </Pressable>
              <Text style={styles.qtyValue}>{quantity}</Text>
              <Pressable
                style={styles.qtyButton}
                onPress={() => setQuantity((q) => q + 1)}
              >
                <Ionicons name="add" size={18} color={colors.secondary} />
              </Pressable>
            </View>

            <Pressable style={styles.addButton} onPress={handleAddToCart}>
              <Ionicons name="cart" size={18} color={colors.textDark} />
              <Text style={styles.addButtonText}>
                Ajouter au panier · {(product.price * quantity).toFixed(2)} DT
              </Text>
            </Pressable>
          </>
        )}
      </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  image: {
    width: '100%',
    height: 280,
  },
  content: {
    padding: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  name: {
    flex: 1,
    fontSize: 22,
    fontWeight: '700',
    color: colors.textDark,
    marginRight: spacing.sm,
  },
  price: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.textDark,
  },
  sectionTitle: {
    marginTop: spacing.lg,
    fontSize: 16,
    fontWeight: '600',
    color: colors.textDark,
  },
  description: {
    marginTop: spacing.sm,
    fontSize: 14,
    lineHeight: 21,
    color: colors.textGrey,
  },
  unavailableBadge: {
    marginTop: spacing.lg,
    backgroundColor: 'rgba(214,69,69,0.1)',
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  unavailableText: {
    color: colors.danger,
  },
  qtySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
    alignSelf: 'flex-start',
  },
  qtyButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  qtyValue: {
    marginHorizontal: spacing.md,
    fontSize: 16,
    fontWeight: '700',
    color: colors.textDark,
    minWidth: 20,
    textAlign: 'center',
  },
  addButton: {
    flexDirection: 'row',
    gap: spacing.xs,
    marginTop: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.sm + 4,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  addButtonText: {
    color: colors.textDark,
    fontWeight: '800',
    fontSize: 15,
  },
});