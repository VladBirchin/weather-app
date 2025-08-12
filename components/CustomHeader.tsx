import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import {
    Platform,
    StatusBar,
    StyleSheet,
    View,
} from 'react-native';
import { useAuth } from '../hooks/useAuth';
import BackButton from './BackButton';
import NavigationButton from './NavigationButton';

interface CustomHeaderProps {
  showBack?: boolean;
  onBack?: () => void;
  showSearch?: boolean;
  showHistory?: boolean;
  showLogout?: boolean;
}

export default function CustomHeader({
  showBack = false,
  onBack,
  showSearch = true,
  showHistory = true,
  showLogout = true,
}: CustomHeaderProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { logout } = useAuth();

  const goToSearch = () => router.push('/search');
  const goToHistory = () => router.push('/history');
  const goToHome = () => router.push('/');

  const handleLogout = async () => {
    try {
      await logout();
      router.replace('/auth');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <View style={styles.header}>
      <StatusBar barStyle="light-content" backgroundColor="#4A90E2" />
      
      <View style={styles.leftSection}>
        {showBack ? (
          <BackButton onPress={onBack} />
        ) : (
          <NavigationButton
            icon="home"
            onPress={goToHome}
            color="#fff"
          />
        )}
      </View>

      <View style={styles.rightSection}>
        {showSearch && pathname !== '/search' && (
          <NavigationButton
            icon="search"
            onPress={goToSearch}
            color="#fff"
          />
        )}
        
        {showHistory && pathname !== '/history' && (
          <NavigationButton
            icon="time"
            onPress={goToHistory}
            color="#fff"
          />
        )}
        
        {showLogout && (
          <NavigationButton
            icon="log-out-outline"
            onPress={handleLogout}
            color="#fff"
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#4A90E2',
    paddingTop: Platform.OS === 'ios' ? 50 : StatusBar.currentHeight || 40,
    paddingBottom: 15,
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  leftSection: {
    flex: 1,
    alignItems: 'flex-start',
  },
  rightSection: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
}); 