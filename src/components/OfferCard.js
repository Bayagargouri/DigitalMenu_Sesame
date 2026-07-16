import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius, spacing, gradients, shadow } from '../core/theme';

export default function OfferCard({ offer }) {
  return (
    <LinearGradient
      colors={gradients.dark}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {offer.title}
        </Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>-{Number(offer.discount).toFixed(0)}%</Text>
        </View>
      </View>
      <Text style={styles.description} numberOfLines={2}>
        {offer.description}
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.md + 2,
    ...shadow.card,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    color: colors.white,
    fontSize: 17,
    fontWeight: '800',
    marginRight: spacing.sm,
  },
  badge: {
    backgroundColor: colors.primary,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  badgeText: {
    color: colors.textDark,
    fontWeight: '800',
    fontSize: 12,
  },
  description: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 13,
    marginTop: spacing.xs,
  },
});
