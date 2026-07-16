import React from 'react';
import { View, Text, TextInput, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useMenuSearch } from '../hooks/useMenuSearch';
import ProductCard from '../components/ProductCard';
import { colors, radius, spacing } from '../core/theme';

export default function SearchScreen({ navigation }) {
  const { query, setQuery, results, isLoading } = useMenuSearch();

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <TextInput
          autoFocus
          value={query}
          onChangeText={setQuery}
          placeholder="Rechercher un plat..."
          placeholderTextColor={colors.textGrey}
          style={styles.input}
        />
      </View>

      {isLoading ? (
        <ActivityIndicator style={{ marginTop: 40 }} color={colors.primary} />
      ) : query.trim() === '' ? (
        <Text style={styles.placeholder}>Commencez à taper pour rechercher un plat</Text>
      ) : results.length === 0 ? (
        <Text style={styles.placeholder}>Aucun résultat trouvé</Text>
      ) : (
        <FlatList
          contentContainerStyle={{ padding: spacing.md }}
          data={results}
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetail', { product: item })}
            />
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchBar: {
    padding: spacing.md,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    fontSize: 15,
  },
  placeholder: {
    textAlign: 'center',
    color: colors.textGrey,
    marginTop: 40,
  },
});
