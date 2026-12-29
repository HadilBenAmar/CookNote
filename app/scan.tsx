import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';
import { useBarcodeScannerOutput, type TargetBarcodeFormat } from 'react-native-vision-camera-barcode-scanner';

import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { useJournalStore } from '@/store/useJournalStore';
import { useRecipesStore } from '@/store/useRecipesStore';
import { spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { parseRecipeQr } from '@/utils/qr';

const FORMATS: TargetBarcodeFormat[] = ['qr-code'];

export default function ScanScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const device = useCameraDevice('back');
  const { hasPermission, canRequestPermission, requestPermission } = useCameraPermission();
  const findById = useRecipesStore((s) => s.findById);
  const setScannedRecipeId = useJournalStore((s) => s.setScannedRecipeId);
  const [message, setMessage] = useState<string | null>(null);
  /** Empêche de traiter le même code plusieurs fois. */
  const locked = useRef(false);

  const handle = async (value: string) => {
    if (locked.current) return;
    locked.current = true;
    const id = parseRecipeQr(value);
    if (!id) {
      setMessage("Ce QR code n'est pas une recette CookNote.");
      return;
    }
    try {
      const recipe = await findById(id);
      setScannedRecipeId(recipe.id);
      router.back();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Erreur inconnue');
    }
  };

  const output = useBarcodeScannerOutput({
    barcodeFormats: FORMATS,
    onBarcodeScanned: (barcodes) => {
      const value = barcodes[0]?.rawValue;
      if (value) void handle(value);
    },
    onError: () => setMessage('Le scan a échoué.'),
  });

  return (
    <SafeAreaView style={[styles.flex, { backgroundColor: colors.background }]}>
      {!hasPermission ? (
        <View style={styles.message}>
          <AppText style={{ textAlign: 'center' }} variant="subtitle">
            CookNote a besoin de la caméra pour scanner un QR code.
          </AppText>
          {canRequestPermission ? (
            <Button label="Autoriser la caméra" onPress={() => void requestPermission()} />
          ) : (
            <Button label="Ouvrir les réglages" onPress={() => void Linking.openSettings()} />
          )}
        </View>
      ) : device ? (
        <Camera style={styles.flex} device={device} isActive outputs={[output]} />
      ) : (
        <View style={styles.message}>
          <AppText>Aucune caméra disponible.</AppText>
        </View>
      )}
      <View style={styles.actions}>
        {message ? (
          <>
            <AppText style={{ color: colors.danger }}>{message}</AppText>
            <Button
              label="Scanner à nouveau"
              onPress={() => {
                locked.current = false;
                setMessage(null);
              }}
            />
          </>
        ) : (
          <AppText muted>Visez le QR code d&apos;une recette.</AppText>
        )}
        <Button variant="outline" label="Fermer" onPress={() => router.back()} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  message: { flex: 1, justifyContent: 'center', padding: spacing.lg, gap: spacing.md },
  actions: { padding: spacing.md, gap: spacing.sm },
});
