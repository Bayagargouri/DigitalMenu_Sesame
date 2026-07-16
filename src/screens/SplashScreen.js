import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors } from '../core/theme';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('QrScan');
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Ionicons name="cafe" size={56} color={colors.primary}/>
      </View>
      <Text style={styles.title}>Menu Numérique</Text>
      <Text style={styles.subtitle}>Scannez, découvrez, savourez</Text>
      <ActivityIndicator color={colors.textDark} style={{ marginTop: 40 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    backgroundColor: colors.white,
    borderRadius: 100,
    padding: 24,
  },
  title: {
    color: colors.textDark,
    fontSize: 26,
    fontWeight: '800',
    marginTop: 24,
    letterSpacing: -0.5,
  },
  subtitle: {
    color: 'rgba(26,26,26,0.65)',
    fontSize: 14,
    marginTop: 8,
    fontWeight: '600',
  },
});
