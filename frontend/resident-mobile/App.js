import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { AuthorityLoginPage } from './src/features/authentication/AuthorityLoginPage';
import { AuthorityRegisterPage } from './src/features/authentication/AuthorityRegisterPage';
import { DashboardPage } from './src/features/authentication/DashboardPage';
import { HomePage } from './src/features/authentication/HomePage';
import { LoginPage } from './src/features/authentication/LoginPage';
import { NoVoterIdRegisterPage } from './src/features/authentication/NoVoterIdRegisterPage';
import { RegisterPage } from './src/features/authentication/RegisterPage';
import { useAuthStore } from './src/store/useAuthStore';
import { useLanguageStore } from './src/store/useLanguageStore';
import { COLORS } from './src/theme/colors';

const Stack = createNativeStackNavigator();

export default function App() {
  const user = useAuthStore((s) => s.user);
  const isAuthHydrated = useAuthStore((s) => s.isHydrated);
  const hydrateAuth = useAuthStore((s) => s.hydrateAuth);
  const isLangLoaded = useLanguageStore((s) => s.isLoaded);
  const hydrateLanguage = useLanguageStore((s) => s.hydrateLanguage);

  useEffect(() => {
    hydrateAuth();
    hydrateLanguage();
  }, [hydrateAuth, hydrateLanguage]);

  if (!isAuthHydrated || !isLangLoaded) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: COLORS.background },
        }}
      >
        {user ? (
          <Stack.Screen name="Dashboard" component={DashboardPage} />
        ) : (
          <>
            <Stack.Screen name="Home" component={HomePage} />
            <Stack.Screen name="Login" component={LoginPage} />
            <Stack.Screen name="AuthorityLogin" component={AuthorityLoginPage} />
            <Stack.Screen name="AuthorityRegister" component={AuthorityRegisterPage} />
            <Stack.Screen name="Register" component={RegisterPage} />
            <Stack.Screen
              name="NoVoterIdRegister"
              component={NoVoterIdRegisterPage}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
  },
});
