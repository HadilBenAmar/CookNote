import { useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Badge } from '@/components/atoms/Badge';
import { radius, spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { UNITS } from '@/theme/units';

interface Props {
  value: string;
  onChange: (unit: string) => void;
}

export function UnitSelect({ value, onChange }: Props) {
  const { colors } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Pressable
        accessibilityRole="button"
        onPress={() => setOpen(true)}
        style={[styles.field, { borderColor: colors.border, backgroundColor: colors.surface }]}
      >
        <AppText variant="caption" muted={!value} numberOfLines={1}>
          {value || 'Unité'} ▾
        </AppText>
      </Pressable>

      {open && (
        <Modal visible transparent animationType="fade" onRequestClose={() => setOpen(false)}>
          <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
            <View style={[styles.sheet, { backgroundColor: colors.background }]}>
              <AppText variant="subtitle">Choisir une unité</AppText>
              <View style={styles.row}>
                {UNITS.map((unit) => (
                  <Badge
                    key={unit}
                    label={unit}
                    selected={unit === value}
                    onPress={() => {
                      onChange(unit);
                      setOpen(false);
                    }}
                  />
                ))}
              </View>
            </View>
          </Pressable>
        </Modal>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  field: { width: 90, alignSelf: 'stretch', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderRadius: radius.sm },
  backdrop: { flex: 1, justifyContent: 'center', padding: spacing.lg, backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: { padding: spacing.md, gap: spacing.md, borderRadius: radius.md },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
