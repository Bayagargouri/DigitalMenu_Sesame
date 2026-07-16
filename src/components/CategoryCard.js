import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors, radius, spacing, shadow } from '../core/theme';

const ICONS_BY_KEYWORD = [
  { keys: ['pizza'], icon: 'pizza' },
  { keys: ['burger'], icon: 'fast-food' },
  { keys: ['dessert', 'sucr'], icon: 'ice-cream' },
  { keys: ['salade', 'salad'], icon: 'leaf' },
  { keys: ['pasta', 'pâte'], icon: 'restaurant' },
  { keys: ['boisson', 'drink'], icon: 'cafe' },
];

function pickIcon(name = '') {
  const lower = name.toLowerCase();
  const found = ICONS_BY_KEYWORD.find((entry) =>
    entry.keys.some((k) => lower.includes(k))
  );
  return found ? found.icon : 'restaurant-outline';
}

export default function CategoryCard({ category, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Pressable style={styles.iconWrap} pointerEvents="none">
        <Ionicons name={pickIcon(category.name)} size={26} color={colors.textDark} />
      </Pressable>
      <Text style={styles.label} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 128,
    borderWidth: 1.5,
    borderColor: colors.border,
    ...shadow.soft,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  iconWrap: {
    width: 52,
    height: 52,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  label: {
    fontWeight: '700',
    fontSize: 13,
    textAlign: 'center',
    color: colors.textDark,
  },
});
