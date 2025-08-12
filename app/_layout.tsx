import { Inter_400Regular, useFonts } from '@expo-google-fonts/inter';
import { Stack } from 'expo-router';
import { useEffect, useRef } from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    View,
} from 'react-native';
import { useAuth } from '../hooks/useAuth';

export default function Layout() {
  const [fontsLoaded, fontError] = useFonts({ Inter_400Regular });
  const { user, loading } = useAuth();
  const isCheckingAuth = useRef(false);

  useEffect(() => {
    if (fontError) {
      console.error('Font loading error:', fontError);
    }
  }, [fontError]);

  if (!fontsLoaded || fontError || loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#4A90E2" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {user ? (
        <>
          <Stack.Screen name="index" />
          <Stack.Screen name="search" />
          <Stack.Screen name="details/[city]" />
          <Stack.Screen name="history" />
        </>
      ) : (
        <Stack.Screen
          name="auth/index"
          options={{
            title: 'Sign In / Sign Up',
            headerTitleStyle: styles.headerTitle,
            headerStyle: styles.header,
          }}
        />
      )}
    </Stack>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F7FA',
  },
  headerTitle: {
    fontFamily: 'Inter_400Regular',
    fontSize: 20,
    color: '#222',
  },
  header: {
    backgroundColor: '#fff',
    shadowColor: 'transparent',
    elevation: 0,
  },
});
