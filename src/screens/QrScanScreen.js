import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { colors } from '../core/theme';

export default function QrScanScreen({ navigation }) {
  const [permission, requestPermission] = useCameraPermissions();
  const hasScanned = useRef(false);

  const handleBarcodeScanned = ({ data }) => {
    if (hasScanned.current || !data) return;
    hasScanned.current = true;
    // Le contenu du QR pourrait encoder l'ID du restaurant/table.
    // Ici, une seule instance de restaurant est gérée : on ouvre directement l'accueil.
    navigation.replace('Home');
  };

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={[styles.container, styles.centered, { backgroundColor: colors.background }]}>
        <Text style={styles.permissionText}>
          L'accès à la caméra est nécessaire pour scanner le QR Code du restaurant.
        </Text>
        <Pressable style={styles.permissionButton} onPress={requestPermission}>
          <Text style={styles.permissionButtonText}>Autoriser la caméra</Text>
        </Pressable>
        <Pressable onPress={() => navigation.replace('Home')}>
          <Text style={[styles.demoLink, { color: colors.secondary }]}>
            Continuer sans scanner (démo)
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={handleBarcodeScanned}
      />
      <View style={styles.overlay} pointerEvents="none">
        <View style={styles.frame} />
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Placez le QR Code du restaurant{'\n'}dans le cadre pour ouvrir le menu
        </Text>
        <Pressable onPress={() => navigation.replace('Home')}>
          <Text style={styles.demoLink}>Continuer sans scanner (démo)</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  frame: {
    width: 260,
    height: 260,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  footer: {
    position: 'absolute',
    bottom: 40,
    left: 24,
    right: 24,
    alignItems: 'center',
  },
  footerText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 14,
    marginBottom: 16,
  },
  demoLink: {
    color: '#fff',
    textDecorationLine: 'underline',
    marginTop: 8,
  },
  permissionText: {
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: 20,
  },
  permissionButton: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 16,
  },
  permissionButtonText: {
    color: colors.textDark,
    fontWeight: '700',
  },
});
