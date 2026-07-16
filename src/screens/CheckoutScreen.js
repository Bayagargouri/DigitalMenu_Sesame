import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';
import { createCommande } from '../services/firestoreService';
import { colors, radius, spacing, typography } from '../core/theme';

export default function CheckoutScreen({ navigation }) {
  const { items, totalPrice, clearCart } = useCart();

  const [nom, setNom] = useState('');
  const [telephone, setTelephone] = useState('');
  const [tableNumero, setTableNumero] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!nom.trim()) newErrors.nom = 'Le nom est requis';
    if (!telephone.trim()) {
      newErrors.telephone = 'Le téléphone est requis';
    } else if (!/^[0-9+ ]{6,15}$/.test(telephone.trim())) {
      newErrors.telephone = 'Numéro de téléphone invalide';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleConfirm = async () => {
    if (items.length === 0) {
      Alert.alert('Panier vide', 'Ajoutez des produits avant de commander.');
      return;
    }
    if (!validate()) return;

    setSubmitting(true);
    try {
      await createCommande({
        items,
        totalPrice,
        client: {
          nom: nom.trim(),
          telephone: telephone.trim(),
          tableNumero: tableNumero.trim(),
          notes: notes.trim(),
        },
      });

      clearCart();
      setOrderConfirmed(true);

      setTimeout(() => {
        navigation.navigate('Home');
      }, 4000);
    } catch (error) {
      console.error('Erreur lors de la création de la commande :', error);
      Alert.alert(
        'Erreur',
        "Impossible d'envoyer votre commande pour le moment. Veuillez réessayer."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (orderConfirmed) {
    return (
      <View style={styles.confirmedContainer}>
        <Ionicons name="checkmark-circle" size={72} color={colors.primary} />
        <Text style={styles.confirmedTitle}>Commande envoyée !</Text>
        <Text style={styles.confirmedSubtitle}>
          Votre commande a bien été transmise en cuisine.{'\n'}
          Vous allez être redirigé vers l'accueil...
        </Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ padding: spacing.md, paddingBottom: spacing.xl }}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Vos informations</Text>
        <Text style={styles.subtitle}>
          Renseignez vos coordonnées pour finaliser la commande.
        </Text>

        <View style={styles.field}>
          <Text style={styles.label}>Nom *</Text>
          <TextInput
            style={[styles.input, errors.nom && styles.inputError]}
            placeholder="Votre nom"
            placeholderTextColor={colors.textGrey}
            value={nom}
            onChangeText={setNom}
          />
          {errors.nom && <Text style={styles.errorText}>{errors.nom}</Text>}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Téléphone *</Text>
          <TextInput
            style={[styles.input, errors.telephone && styles.inputError]}
            placeholder="Ex : 55 123 456"
            placeholderTextColor={colors.textGrey}
            keyboardType="phone-pad"
            value={telephone}
            onChangeText={setTelephone}
          />
          {errors.telephone && (
            <Text style={styles.errorText}>{errors.telephone}</Text>
          )}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Numéro de table (optionnel)</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex : Table 12"
            placeholderTextColor={colors.textGrey}
            value={tableNumero}
            onChangeText={setTableNumero}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Notes (optionnel)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Allergies, préférences, remarques..."
            placeholderTextColor={colors.textGrey}
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={3}
          />
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Récapitulatif</Text>
          {items.map((item) => (
            <View key={item.id} style={styles.summaryRow}>
              <Text style={styles.summaryItemText} numberOfLines={1}>
                {item.quantity} × {item.name}
              </Text>
              <Text style={styles.summaryItemPrice}>
                {(item.price * item.quantity).toFixed(2)} DT
              </Text>
            </View>
          ))}
          <View style={styles.summaryDivider} />
          <View style={styles.summaryRow}>
            <Text style={styles.summaryTotalLabel}>Total</Text>
            <Text style={styles.summaryTotalValue}>
              {totalPrice.toFixed(2)} DT
            </Text>
          </View>
        </View>

        <Pressable
          style={[styles.confirmButton, submitting && { opacity: 0.7 }]}
          onPress={handleConfirm}
          disabled={submitting}
        >
          {submitting ? (
            <ActivityIndicator color={colors.textDark} />
          ) : (
            <>
              <Ionicons name="checkmark-circle-outline" size={18} color={colors.textDark} />
              <Text style={styles.confirmButtonText}>Confirmer la commande</Text>
            </>
          )}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  confirmedContainer: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  confirmedTitle: {
    ...typography.h1,
    color: colors.textDark,
    marginTop: spacing.md,
  },
  confirmedSubtitle: {
    ...typography.body,
    color: colors.textGrey,
    textAlign: 'center',
    marginTop: spacing.sm,
    lineHeight: 20,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  title: {
    ...typography.h1,
    color: colors.textDark,
  },
  subtitle: {
    ...typography.body,
    color: colors.textGrey,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  field: {
    marginBottom: spacing.md,
  },
  label: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.textDark,
    marginBottom: spacing.xs,
  },
  input: {
    backgroundColor: colors.white,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.sm + 2,
    fontSize: 14,
    color: colors.textDark,
    borderWidth: 1,
    borderColor: colors.border,
  },
  inputError: {
    borderColor: colors.danger,
  },
  errorText: {
    color: colors.danger,
    fontSize: 12,
    marginTop: 4,
  },
  textArea: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  summaryCard: {
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  summaryTitle: {
    ...typography.h2,
    color: colors.textDark,
    marginBottom: spacing.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  summaryItemText: {
    flex: 1,
    fontSize: 13,
    color: colors.textGrey,
    marginRight: spacing.sm,
  },
  summaryItemPrice: {
    fontSize: 13,
    color: colors.textDark,
    fontWeight: '600',
  },
  summaryDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  summaryTotalLabel: {
    ...typography.h2,
    color: colors.textDark,
  },
  summaryTotalValue: {
    ...typography.h2,
    color: colors.textDark,
  },
  confirmButton: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.sm + 4,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: colors.primary,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  confirmButtonText: {
    color: colors.textDark,
    fontWeight: '800',
    fontSize: 15,
  },
});