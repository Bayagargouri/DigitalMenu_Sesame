import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { useCategories } from '../hooks/useCategories';
import { useOffers } from '../hooks/useOffers';
import AppHeader from '../components/AppHeader';
import CategoryCard from '../components/CategoryCard';
import OfferCard from '../components/OfferCard';
import { colors, spacing, typography, radius } from '../core/theme';

export default function HomeScreen({ navigation }) {
  const { categories, isLoading: loadingCategories, error: categoriesError } =
    useCategories();
  const { offers, isLoading: loadingOffers } = useOffers();

  return (
    <View style={styles.container}>
      <AppHeader navigation={navigation} title="Notre Menu" />

      <FlatList
        contentContainerStyle={{ padding: spacing.md, paddingBottom: spacing.xxl }}
        ListHeaderComponent={
          <>
            {!loadingOffers && offers.length > 0 && (
              <View style={{ marginBottom: spacing.lg }}>
                <View style={styles.sectionHeader}>
                  <Text style={typography.h2}>Offres du moment</Text>
                  <Pressable
                    onPress={() => navigation.navigate('Offers')}
                    style={styles.linkPill}
                  >
                    <Text style={styles.link}>Voir tout</Text>
                  </Pressable>
                </View>
                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  data={offers}
                  keyExtractor={(item) => item.id}
                  ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
                  renderItem={({ item }) => (
                    <View style={{ width: 280 }}>
                      <OfferCard offer={item} />
                    </View>
                  )}
                />
              </View>
            )}

            <View style={styles.sectionHeader}>
              <Text style={typography.h2}>Catégories</Text>
              <Pressable
                onPress={() => navigation.navigate('Categories')}
                style={styles.linkPill}
              >
                <Text style={styles.link}>Voir tout</Text>
              </Pressable>
            </View>
          </>
        }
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
          loadingCategories ? (
            <ActivityIndicator style={{ marginTop: 40 }} color={colors.primary} />
          ) : categoriesError ? (
            <Text style={{ color: colors.danger, textAlign: 'center' }}>
              {categoriesError}
            </Text>
          ) : (
            <Text style={{ textAlign: 'center', color: colors.textGrey }}>
              Aucune catégorie disponible
            </Text>
          )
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  linkPill: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  link: {
    color: colors.textDark,
    fontWeight: '700',
    fontSize: 12,
  },
});
