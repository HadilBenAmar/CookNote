import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/atoms/AppText';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';
import { AppLayout } from '@/components/templates/AppLayout';
import { useAuthStore } from '@/store/useAuthStore';
import { spacing } from '@/theme/theme';
import { useTheme } from '@/theme/ThemeContext';
import { isValidEmail, isValidPassword } from '@/utils/validators';

export default function RegisterScreen() {
  const { colors } = useTheme();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [submitted, setSubmitted] = useState(false);
  const register = useAuthStore((s) => s.register);
  const clearError = useAuthStore((s) => s.clearError);
  const status = useAuthStore((s) => s.status);
  const error = useAuthStore((s) => s.error);

  useEffect(() => clearError, [clearError]);

  const errors = {
    name: form.name.trim() ? null : 'Le nom est obligatoire.',
    email: isValidEmail(form.email) ? null : 'Email invalide.',
    password: isValidPassword(form.password) ? null : 'Au moins 8 caractères.',
    confirm: form.confirm === form.password ? null : 'Les mots de passe diffèrent.',
  };

  const submit = () => {
    setSubmitted(true);
    if (Object.values(errors).every((e) => e === null)) {
      void register(form.name, form.email, form.password);
    }
  };

  const field = (key: keyof typeof form, placeholder: string) => (
    <View style={styles.field}>
      <Input
        value={form[key]}
        onChangeText={(value) => setForm((current) => ({ ...current, [key]: value }))}
        placeholder={placeholder}
        secureTextEntry={key === 'password' || key === 'confirm'}
        keyboardType={key === 'email' ? 'email-address' : 'default'}
        autoCapitalize={key === 'name' ? 'words' : 'none'}
      />
      {submitted && errors[key] && (
        <AppText variant="caption" style={{ color: colors.danger }}>
          {errors[key]}
        </AppText>
      )}
    </View>
  );

  return (
    <AppLayout safeBottom title="Inscription" back profile={false} scroll centered>
      <View style={styles.form}>
        <AppText style={[styles.logo, { color: colors.primary }]}>CookNote</AppText>
        {field('name', 'Nom')}
        {field('email', 'Email')}
        {field('password', 'Mot de passe')}
        {field('confirm', 'Confirmer le mot de passe')}
        {error && <AppText style={{ color: colors.danger }}>{error}</AppText>}
        <Button label={status === 'loading' ? 'Création…' : "S'inscrire"} onPress={submit} />
      </View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  form: { width: '100%', maxWidth: 420, alignSelf: 'center', padding: spacing.lg, gap: spacing.sm },
  logo: { fontSize: 40, lineHeight: 52, fontWeight: '800', textAlign: 'center', marginBottom: spacing.md },
  field: { gap: spacing.xs },
});
