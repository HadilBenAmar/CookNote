import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { spacing } from '@/theme/theme';

interface Props {
  title: string;
  back?: boolean;
  profile?: boolean;
}

export function Header({ title, back = false, profile = true }: Props) {
  const router = useRouter();
  return (
    <View style={styles.header}>
      {back && <Button variant="outline" label="←" onPress={() => router.back()} />}
      <AppText variant="title" style={styles.title} numberOfLines={1}>
        {title}
      </AppText>
      {profile && <Button variant="outline" label="👤" onPress={() => router.push('/profile')} />}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md },
  title: { flex: 1 },
});
