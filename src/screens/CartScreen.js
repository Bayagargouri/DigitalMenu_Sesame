import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';
import { getProductImage } from '../assets/imageMap';
import { colors, radius, spacing, typography } from '../core/theme';

function CartItemRow({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <View style={styles.itemRow}>
      <Image source={getProductImage(item.image)} style={styles.itemImage} />

      <View style={styles.itemInfo}>
        <Text style={styles.itemName} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={styles.itemUnitPrice}>
          {Number(item.price).toFixed(2)} DT / unité
        </Text>

        <View style={styles.qtyRow}>
          <Pressable
            style={styles.qtyButton}
            onPress={onDecrease}
            hitSlop={8}
          >
            <Ionicons
              name={item.quantity === 1 ? 'trash-outline' : 'remove'}
              size={16}
              color={colors.secondary}
            />
          </Pressable>

          <Text style={styles.qtyValue}>{item.quantity}</Text>

          <Pressable style={styles.qtyButton} onPress={onIncrease} hitSlop={8}>
            <Ionicons name="add" size={16} color={colors.secondary} />
          </Pressable>
        </View>
      </View>

      <View style={styles.itemRightCol}>
        <Text style={styles.itemTotal}>
          {(item.price * item.quantity).toFixed(2)} DT
        </Text>
        <Pressable onPress={onRemove} hitSlop={8}>
          <Ionicons name="close-circle" size={20} color={colors.danger} />
        </Pressable>
      </View>
    </View>
  );
}

export default function CartScreen({ navigation }) {
  const {
    items,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    totalPrice,
  } = useCart();

  const handleCheckout = () => {
    navigation.navigate('Checkout');
  };

  if (items.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="cart-outline" size={64} color={colors.textGrey} />
        <Text style={styles.emptyText}>Votre panier est vide</Text>
        <Pressable
          style={styles.emptyButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.emptyButtonText}>Voir le menu</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.md }}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        renderItem={({ item }) => (
          <CartItemRow
            item={item}
            onIncrease={() => increaseQuantity(item.id)}
            onDecrease={() => decreaseQuantity(item.id)}
            onRemove={() => removeFromCart(item.id)}
          />
        )}
      />

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{totalPrice.toFixed(2)} DT</Text>
        </View>

        <Pressable style={styles.checkoutButton} onPress={handleCheckout}>
          <Text style={styles.checkoutButtonText}>Passer la commande</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.lg,
  },
  emptyText: {
    marginTop: spacing.md,
    fontSize: 16,
    color: colors.textGrey,
  },
  emptyButton: {
    marginTop: spacing.lg,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.md,
  },
  emptyButtonText: {
    color: colors.textDark,
    fontWeight: '700',
  },
  itemRow: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.sm,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  itemImage: {
    width: 64,
    height: 64,
    borderRadius: radius.sm,
  },
  itemInfo: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  itemName: {
    fontWeight: '600',
    fontSize: 14,
    color: colors.textDark,
  },
  itemUnitPrice: {
    fontSize: 12,
    color: colors.textGrey,
    marginTop: 2,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  qtyButton: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  qtyValue: {
    marginHorizontal: spacing.sm,
    fontWeight: '600',
    fontSize: 14,
    color: colors.textDark,
    minWidth: 18,
    textAlign: 'center',
  },
  itemRightCol: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 64,
    marginLeft: spacing.sm,
  },
  itemTotal: {
    fontWeight: '700',
    fontSize: 14,
    color: colors.primary,
  },
  footer: {
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  totalLabel: {
    ...typography.h2,
    color: colors.textDark,
  },
  totalValue: {
    ...typography.h2,
    color: colors.textDark,
  },
  checkoutButton: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.sm + 4,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  checkoutButtonText: {
    color: colors.textDark,
    fontWeight: '800',
    fontSize: 15,
  },
});