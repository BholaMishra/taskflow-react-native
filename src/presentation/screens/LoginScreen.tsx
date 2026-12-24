import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CheckSquare } from 'lucide-react-native';
import { RootStackParamList } from '../navigation/types';
import { useLoginViewModel } from '../viewmodels/useLoginViewModel';
import { useAppTheme } from '../providers/AppProviders';
import { PrimaryButton } from '../components/PrimaryButton';
type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;
export function LoginScreen({ navigation }: Props): React.JSX.Element {
  const vm = useLoginViewModel(() => navigation.replace('Main'));
  const { theme } = useAppTheme();
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.page, { backgroundColor: theme.colors.background }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View
            style={[styles.logo, { backgroundColor: theme.colors.primary }]}
          >
            <CheckSquare color="#FFFFFF" size={34} />
          </View>
          <Text style={[styles.brand, { color: theme.colors.text }]}>
            TaskFlow
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.muted }]}>
            A calmer way to get things done.
          </Text>
          <View style={styles.form}>
            <Text style={[styles.heading, { color: theme.colors.text }]}>
              Welcome back
            </Text>
            <Text style={[styles.help, { color: theme.colors.muted }]}>
              Sign in to see your team's tasks.
            </Text>
            <Text style={[styles.label, { color: theme.colors.text }]}>
              Username
            </Text>
            <TextInput
              accessibilityLabel="Username"
              autoCapitalize="none"
              value={vm.username}
              onChangeText={vm.setUsername}
              placeholder="e.g. alex"
              placeholderTextColor={theme.colors.muted}
              style={[
                styles.input,
                {
                  backgroundColor: theme.colors.surface,
                  color: theme.colors.text,
                  borderColor: theme.colors.border,
                },
              ]}
            />
            <Text style={[styles.label, { color: theme.colors.text }]}>
              Password
            </Text>
            <TextInput
              accessibilityLabel="Password"
              secureTextEntry
              value={vm.password}
              onChangeText={vm.setPassword}
              placeholder="Enter your password"
              placeholderTextColor={theme.colors.muted}
              style={[
                styles.input,
                {
                  backgroundColor: theme.colors.surface,
                  color: theme.colors.text,
                  borderColor: theme.colors.border,
                },
              ]}
            />
            {!!vm.error && (
              <Text
                accessibilityRole="alert"
                style={[styles.error, { color: theme.colors.danger }]}
              >
                {vm.error}
              </Text>
            )}
            <View style={{ marginTop: 20 }}>
              <PrimaryButton
                title="Sign in"
                onPress={vm.login}
                loading={vm.loading}
              />
            </View>
            <Text style={[styles.demo, { color: theme.colors.muted }]}>
              Demo prototype · Any non-empty credentials work
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  content: { width: '100%', maxWidth: 440, alignSelf: 'center' },
  logo: {
    width: 68,
    height: 68,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 14,
  },
  brand: {
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: -0.8,
  },
  subtitle: { fontSize: 14, textAlign: 'center', marginTop: 7 },
  form: { marginTop: 42 },
  heading: { fontSize: 24, fontWeight: '800' },
  help: { fontSize: 14, marginTop: 6, marginBottom: 26 },
  label: { fontSize: 13, fontWeight: '700', marginBottom: 8, marginTop: 15 },
  input: {
    height: 54,
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 15,
    fontSize: 15,
  },
  error: { fontSize: 13, marginTop: 12, marginBottom: 4 },
  demo: { fontSize: 12, textAlign: 'center', marginTop: 16 },
});
