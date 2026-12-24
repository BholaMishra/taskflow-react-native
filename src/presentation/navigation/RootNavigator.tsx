import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import { useServices, useAppTheme } from '../providers/AppProviders';
import { LoginScreen } from '../screens/LoginScreen';
import { MainTabs } from './MainTabs';
import { TaskDetailScreen } from '../screens/TaskDetailScreen';
const Stack = createNativeStackNavigator<RootStackParamList>();
export function RootNavigator(): React.JSX.Element {
  const { auth } = useServices();
  const { theme } = useAppTheme();
  const [initialRoute, setInitialRoute] = useState<'Login' | 'Main' | null>(
    null,
  );
  useEffect(() => {
    let active = true;
    void auth
      .hasSession()
      .then(value => {
        if (active) setInitialRoute(value ? 'Main' : 'Login');
      })
      .catch(() => {
        if (active) setInitialRoute('Login');
      });
    return () => {
      active = false;
    };
  }, [auth]);
  if (!initialRoute) return <></>;
  return (
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.text,
        contentStyle: { backgroundColor: theme.colors.background },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Main"
        component={MainTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="TaskDetail"
        component={TaskDetailScreen}
        options={{ title: 'Task details' }}
      />
    </Stack.Navigator>
  );
}
