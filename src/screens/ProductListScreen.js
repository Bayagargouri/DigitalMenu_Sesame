import React from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useProducts } from '../hooks/useProducts';
import AppHeader from '../components/AppHeader';
import ProductCard from '../components/ProductCard';
import { colors, spacing } from '../core/theme';

export default function ProductListScreen({ route, navigation }) {
  const { category } = route.params;
  const { products, isLoading, error } = useProducts(category.id);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <AppHeader navigation={navigation} title={category.name} showBack />
        <View style={styles.centered}>
          <ActivityIndicator color={colors.primary} />
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <AppHeader navigation={navigation} title={category.name} showBack />
        <View style={styles.centered}>
          <Text style={{ color: colors.danger }}>{error}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppHeader navigation={navigation} title={category.name} showBack />
      <FlatList
        contentContainerStyle={{ padding: spacing.md }}
        data={products}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetail', { product: item })}
          />
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', color: colors.textGrey, marginTop: 40 }}>
            Aucun plat disponible dans cette catégorie
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
