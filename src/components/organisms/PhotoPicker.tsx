import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { CameraModal } from '@/components/organisms/CameraModal';
import { radius, spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { persistPhoto } from '@/utils/photos';

interface Props {
  uri: string;
  onChange: (uri: string) => void;
}

/** Photo prise avec la caméra de l'application ou importée de la galerie. */
export function PhotoPicker({ uri, onChange }: Props) {
  const { colors } = useTheme();
  const [cameraOpen, setCameraOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const keep = async (temporaryUri: string) => {
    try {
      setError(null);
      onChange(await persistPhoto(temporaryUri));
    } catch {
      setError("Impossible d'enregistrer la photo.");
    }
  };

  const pickFromGallery = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.8 });
      const asset = result.assets?.[0];
      if (asset) await keep(asset.uri);
    } catch {
      setError("Impossible d'ouvrir la galerie.");
    }
  };

  return (
    <View style={styles.box}>
      {uri !== '' && <Image source={{ uri }} style={styles.image} />}
      <Button variant="outline" label="📷 Prendre une photo" onPress={() => setCameraOpen(true)} />
      <Button variant="outline" label="🖼️ Choisir dans la galerie" onPress={() => void pickFromGallery()} />
      {uri !== '' && <Button variant="outline" label="Retirer la photo" onPress={() => onChange('')} />}
      {error && <AppText style={{ color: colors.danger }}>{error}</AppText>}
      {cameraOpen && (
        <CameraModal
          onClose={() => setCameraOpen(false)}
          onCapture={(photoUri) => {
            setCameraOpen(false);
            void keep(photoUri);
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: spacing.sm },
  image: { width: '100%', aspectRatio: 4 / 3, borderRadius: radius.md },
});
