import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface ErrorMessageProps {
  message: string;
  type?: 'error' | 'warning' | 'info';
}

export default function ErrorMessage({ message, type = 'error' }: ErrorMessageProps) {
  const getIconName = () => {
    switch (type) {
      case 'warning':
        return 'warning';
      case 'info':
        return 'information-circle';
      default:
        return 'alert-circle';
    }
  };

  const getColors = () => {
    switch (type) {
      case 'warning':
        return {
          background: '#FFF3CD',
          border: '#FFEAA7',
          text: '#856404',
          icon: '#F39C12',
        };
      case 'info':
        return {
          background: '#D1ECF1',
          border: '#BEE5EB',
          text: '#0C5460',
          icon: '#17A2B8',
        };
      default:
        return {
          background: '#F8D7DA',
          border: '#F5C6CB',
          text: '#721C24',
          icon: '#DC3545',
        };
    }
  };

  const colors = getColors();

  return (
    <View style={[styles.container, { backgroundColor: colors.background, borderColor: colors.border }]}>
      <View style={styles.iconContainer}>
        <Ionicons name={getIconName() as any} size={24} color={colors.icon} />
      </View>
      <Text style={[styles.text, { color: colors.text }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    margin: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  iconContainer: {
    marginRight: 12,
  },
  text: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'left',
    lineHeight: 22,
  },
});