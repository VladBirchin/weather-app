import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    Platform,
    StyleSheet,
    TouchableOpacity,
    ViewStyle,
} from 'react-native';

interface NavigationButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  color?: string;
  size?: number;
  style?: ViewStyle;
  disabled?: boolean;
}

export default function NavigationButton({
  icon,
  onPress,
  color = '#fff',
  size = 24,
  style,
  disabled = false,
}: NavigationButtonProps) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: `${color}20` },
        disabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
    >
      <Ionicons 
        name={icon} 
        size={size} 
        color={disabled ? '#999' : color} 
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
    ...Platform.select({
      ios: {
        shadowOpacity: 0.2,
      },
    }),
  },
  disabled: {
    opacity: 0.5,
    backgroundColor: '#ccc',
  },
}); 