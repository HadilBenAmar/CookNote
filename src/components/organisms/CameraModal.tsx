import { useRef, useState } from 'react';
import { Linking, Modal, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Camera, useCameraDevice, useCameraPermission, usePhotoOutput } from 'react-native-vision-camera';

import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';

interface Props {
  onClose: () => void;
  onCapture: (uri: string) => void;
}

/** Monté seulement quand la caméra est ouverte. */
export function CameraModal({ onClose, onCapture }: Props) {
  const { colors } = useTheme();
  const device = useCameraDevice('back');
  const { hasPermission, canRequestPermission, requestPermission } = useCameraPermission();
  const photoOutput = usePhotoOutput();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const capturing = useRef(false);

  const capture = async () => {
    if (capturing.current) return;
    capturing.current = true;
    setBusy(true);
    setError(null);
    try {
      const photo = await photoOutput.capturePhotoToFile({ flashMode: 'off' }, {});
      onCapture(`file://${photo.filePath}`);
    } catch {
      setError('La photo a échoué. Réessayez.');
    } finally {
      capturing.current = false;
      setBusy(false);
    }
  };

  return (
    <Modal visible animationType="slide" onRequestClose={onClose}>
      <SafeAreaProvider>
        <SafeAreaView style={[styles.flex, { backgroundColor: colors.background }]}>
          {!hasPermission ? (
            <View style={styles.message}>
              <AppText>CookNote a besoin de la caméra pour photographier vos plats.</AppText>
              {canRequestPermission ? (
                <Button label="Autoriser la caméra" onPress={() => void requestPermission()} />
              ) : (
                <Button label="Ouvrir les réglages" onPress={() => void Linking.openSettings()} />
              )}
            </View>
          ) : device ? (
            <Camera style={styles.flex} device={device} isActive outputs={[photoOutput]} />
          ) : (
            <View style={styles.message}>
              <AppText>Aucune caméra disponible.</AppText>
            </View>
          )}
          <View style={styles.actions}>
            {error && <AppText style={{ color: colors.danger }}>{error}</AppText>}
            {hasPermission && device && (
              <Button label={busy ? 'Capture…' : '📸 Prendre la photo'} onPress={() => void capture()} />
            )}
            <Button variant="outline" label="Annuler" onPress={onClose} />
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  message: { flex: 1, justifyContent: 'center', padding: spacing.lg, gap: spacing.md },
  actions: { padding: spacing.md, gap: spacing.sm },
});
