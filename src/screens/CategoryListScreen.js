import React from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useCategories } from '../hooks/useCategories';
import AppHeader from '../components/AppHeader';
import CategoryCard from '../components/CategoryCard';
import { colors, spacing } from '../core/theme';

export default function CategoryListScreen({ navigation }) {
  const { categories, isLoading, error } = useCategories();

  if (isLoading) {
    return (
      <View style={styles.container}>
        <AppHeader navigation={navigation} title="Catégories" showBack />
        <View style={styles.centered}>
          <ActivityIndicator color={colors.primary} />
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <AppHeader navigation={navigation} title="Catégories" showBack />
        <View style={styles.centered}>
          <Text style={{ color: colors.danger }}>{error}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <AppHeader navigation={navigation} title="Catégories" showBack />
      <FlatList
        contentContainerStyle={{ padding: spacing.md }}
        data={categories}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ gap: spacing.sm }}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        renderItem={({ item }) => (
          <CategoryCard
            category={item}
            onPress={() => navigation.navigate('Products', { category: item })}
          />
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: 'center', color: colors.textGrey, marginTop: 40 }}>
            Aucune catégorie disponible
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
