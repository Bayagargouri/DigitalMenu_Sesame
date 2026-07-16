import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Pressable, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { collection, query, where, onSnapshot, orderBy, limit } from 'firebase/firestore';

import { db } from '../config/firebase';
import { colors, spacing, typography, radius } from '../core/theme';

// IMPORTANT:
// Cette page est volontairement très simple côté client : elle lit uniquement la commande créée
// au moment du checkout via un champ de référence (commandeId).
// On s'appuie sur une rule Firestore qui autorise au moins la lecture.

export default function OrderStatusScreen({ route, navigation }) {
  const { commandeId } = route?.params || {};

  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!commandeId) {
      setLoading(false);
      setError('Commande introuvable.');
      return;
    }

    setLoading(true);
    const ref = db;

    // Au lieu de collection/where, on lit par doc id : Firestore SDK JS permet doc().
    // Ici on reste cohérent avec l’existant et on fait une requête limitée.
    // (Si la règle Firestore est stricte, cette requête doit rester autorisée.)
    const q = query(
      collection(ref, 'Commande'),
      where('__name__', '==', commandeId),
      limit(1)
    );

    const unsub = onSnapshot(
      q,
      (snap) => {
        const doc = snap.docs[0];
        if (!doc) {
          setStatus(null);
          setError('Commande non trouvée.');
        } else {
          const data = doc.data();
          setStatus(data?.statut ?? null);
          setError(null);
        }
        setLoading(false);
      },
      (e) => {
        setError("Impossible de charger le statut.");
        setLoading(false);
        console.error(e);
      }
    );

    return () => unsub();
  }, [commandeId]);

  const labelForStatus = (s) => {
    if (!s) return 'En attente...';
    switch (s) {
      case 'en_attente':
        return 'En attente';
      case 'en_cuisine':
        return 'En cuisine';
      case 'terminee':
        return 'Terminée';
      default:
        return s;
    }
  };

  const subtitle =
    loading
      ? 'Mise à jour en cours...'
      : error
        ? 'Une erreur est survenue.'
        : 'Statut de votre commande.';

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.iconCircle}>
          <Ionicons name="receipt-outline" size={44} color={colors.primary} />
        </View>

        <Text style={styles.title}>Suivi de commande</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>

        {loading ? (
          <ActivityIndicator color={colors.primary} style={{ marginTop: spacing.md }} />
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : (
          <View style={{ marginTop: spacing.lg, alignItems: 'center' }}>
            <Text style={styles.statusText}>{labelForStatus(status)}</Text>
            {commandeId ? (
              <Text style={styles.smallText} numberOfLines={1}>
                ID: {commandeId}
              </Text>
            ) : null}
          </View>
        )}
      </View>

      <Pressable style={styles.backBtn} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.backBtnText}>Retour à l’accueil</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing.md,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h2,
    color: colors.textDark,
    marginTop: 4,
  },
  subtitle: {
    ...typography.body,
    color: colors.textGrey,
    textAlign: 'center',
    marginTop: 6,
  },
  statusText: {
    ...typography.h1,
    color: colors.primary,
    textAlign: 'center',
  },
  smallText: {
    marginTop: spacing.sm,
    color: colors.textGrey,
    fontSize: 12,
    maxWidth: 260,
  },
  errorText: {
    marginTop: spacing.md,
    color: colors.danger,
    textAlign: 'center',
  },
  backBtn: {
    marginTop: spacing.lg,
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
  backBtnText: {
    color: colors.textDark,
    fontWeight: '800',
    fontSize: 15,
  },
});

