import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { Alert, Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { Moon, Sun, LogOut, ShieldCheck } from 'lucide-react-native';
import { useAppTheme, useServices } from '../providers/AppProviders';
export function SettingsScreen(): React.JSX.Element {
  const { theme, isDark, toggleTheme } = useAppTheme();
  const { auth } = useServices();
  const navigation = useNavigation<any>();
  const logout = () =>
    Alert.alert(
      'Sign out?',
      'Your locally cached tasks will remain on this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign out',
          style: 'destructive',
          onPress: () =>
            void auth
              .logout()
              .then(() =>
                navigation
                  .getParent()
                  ?.reset({ index: 0, routes: [{ name: 'Login' }] }),
              )
              .catch(() =>
                Alert.alert('Unable to sign out', 'Please try again.'),
              ),
        },
      ],
    );
  return (
    <View style={[styles.page, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.heading, { color: theme.colors.text }]}>
        Settings
      </Text>
      <View
        style={[
          styles.row,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        {isDark ? (
          <Moon color={theme.colors.primary} />
        ) : (
          <Sun color={theme.colors.primary} />
        )}
        <View style={styles.copy}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            Dark appearance
          </Text>
          <Text style={[styles.sub, { color: theme.colors.muted }]}>
            Switch between light and dark themes
          </Text>
        </View>
        <Switch
          value={isDark}
          onValueChange={toggleTheme}
          trackColor={{ true: theme.colors.primary }}
        />
      </View>
      <View
        style={[
          styles.row,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <ShieldCheck color={theme.colors.success} />
        <View style={styles.copy}>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            Secure session
          </Text>
          <Text style={[styles.sub, { color: theme.colors.muted }]}>
            JWT stored in device Keychain / Keystore
          </Text>
        </View>
      </View>
      <Pressable
        onPress={logout}
        style={[
          styles.row,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
          },
        ]}
      >
        <LogOut color={theme.colors.danger} />
        <Text
          style={[styles.title, { color: theme.colors.danger, marginLeft: 12 }]}
        >
          Sign out
        </Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, padding: 20 },
  heading: { fontSize: 30, fontWeight: '800', marginBottom: 22 },
  row: {
    minHeight: 76,
    borderWidth: 1,
    borderRadius: 17,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  copy: { flex: 1, marginLeft: 13 },
  title: { fontWeight: '700', fontSize: 15 },
  sub: { fontSize: 12, marginTop: 4 },
});
