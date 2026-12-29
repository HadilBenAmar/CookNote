import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import { AppLayout } from '@/components/templates/AppLayout';
import { useAuthStore } from '@/store/useAuthStore';
import { spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';

export default function LoginScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const login = useAuthStore((s) => s.login);
  const clearError = useAuthStore((s) => s.clearError);
  const status = useAuthStore((s) => s.status);
  const error = useAuthStore((s) => s.error);

  useEffect(() => clearError, [clearError]);

  return (
    <AppLayout safeBottom title="Connexion" profile={false} scroll centered>
      <View style={styles.form}>
        <AppText style={[styles.logo, { color: colors.primary }]}>CookNote</AppText>
        <Input value={email} onChangeText={setEmail} placeholder="Email" keyboardType="email-address" autoCapitalize="none" />
        <Input value={password} onChangeText={setPassword} placeholder="Mot de passe" secureTextEntry={!visible} autoCapitalize="none" />
        <Button variant="outline" label={visible ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} onPress={() => setVisible(!visible)} />
        {error && <AppText style={{ color: colors.danger }}>{error}</AppText>}
        <Button label={status === 'loading' ? 'Connexion…' : 'Se connecter'} onPress={() => void login(email, password)} />
        <Button
          variant="outline"
          label="Créer un compte"
          onPress={() => {
            clearError();
            router.push('/register');
          }}
        />
      </View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  form: { width: '100%', maxWidth: 420, alignSelf: 'center', padding: spacing.lg, gap: spacing.sm },
  logo: { fontSize: 40, lineHeight: 52, fontWeight: '800', textAlign: 'center', marginBottom: spacing.md },
});
