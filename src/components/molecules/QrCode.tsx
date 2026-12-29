import qrcode from 'qrcode-generator';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

interface Props {
  value: string;
  size?: number;
}

/** QR code dessiné avec des View : aucune librairie native, toujours noir sur blanc. */
export function QrCode({ value, size = 220 }: Props) {
  const rows = useMemo(() => {
    const qr = qrcode(0, 'M');
    qr.addData(value);
    qr.make();
    const count = qr.getModuleCount();
    return Array.from({ length: count }, (_, row) =>
      Array.from({ length: count }, (_, col) => qr.isDark(row, col)),
    );
  }, [value]);

  // Taille entière pour éviter les lignes blanches entre les cases.
  const cell = Math.max(1, Math.floor(size / (rows.length || 1)));

  return (
    <View accessibilityLabel={`QR code ${value}`} style={[styles.frame, { padding: cell * 4 }]}>
      {rows.map((row, y) => (
        <View key={y} style={styles.row}>
          {row.map((dark, x) => (
            <View key={x} style={{ width: cell, height: cell, backgroundColor: dark ? '#000000' : '#FFFFFF' }} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { alignSelf: 'center', backgroundColor: '#FFFFFF' },
  row: { flexDirection: 'row' },
});
