// src/components/CustomButton.jsx
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, ActivityIndicator, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';
import { useTheme } from '../constants/ThemeContext';

export default function CustomButton({
  title,
  onPress,
  variant = 'primary', // 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost'
  size = 'md', // 'sm' | 'md' | 'lg'
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  style,
  textStyle,
}) {
  const { colors, isDarkMode } = useTheme();

  // Resolución de estilos por variante
  let bg = colors.vetPrimaryBlue;
  let textColor = '#ffffff';
  let border = 'transparent';

  if (variant === 'secondary') {
    bg = isDarkMode ? '#334155' : colors.vetPrimaryLight;
    textColor = isDarkMode ? '#f8fafc' : colors.vetDeepBlue;
  } else if (variant === 'danger') {
    bg = colors.vetDangerRed;
    textColor = '#ffffff';
  } else if (variant === 'outline') {
    bg = 'transparent';
    textColor = colors.vetPrimaryBlue;
    border = colors.vetPrimaryBlue;
  } else if (variant === 'ghost') {
    bg = 'transparent';
    textColor = colors.textMuted;
  }

  // Padding por tamaño
  const sizeStyles = {
    sm: { paddingVertical: 8, paddingHorizontal: 12, minHeight: 36, fontSize: 12 },
    md: { paddingVertical: 12, paddingHorizontal: 18, minHeight: 46, fontSize: 14 },
    lg: { paddingVertical: 14, paddingHorizontal: 24, minHeight: 52, fontSize: 16 },
  }[size] || { paddingVertical: 12, paddingHorizontal: 18, minHeight: 46, fontSize: 14 };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={{ opacity: disabled ? 0.5 : 1 }}
    >
      <MotiView
        from={{ scale: 1 }}
        animate={{ scale: 1 }}
        transition={{ type: 'timing', duration: 150 }}
        style={[
          styles.btn,
          {
            backgroundColor: bg,
            borderColor: border,
            borderWidth: border !== 'transparent' ? 1.5 : 0,
            paddingVertical: sizeStyles.paddingVertical,
            paddingHorizontal: sizeStyles.paddingHorizontal,
            minHeight: sizeStyles.minHeight,
            shadowColor: variant === 'primary' ? colors.vetPrimaryBlue : 'transparent',
          },
          style,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={textColor} size="small" />
        ) : (
          <View style={styles.contentRow}>
            {icon && iconPosition === 'left' && (
              <Ionicons name={icon} size={sizeStyles.fontSize + 4} color={textColor} style={{ marginRight: 6 }} />
            )}
            <Text style={[styles.text, { color: textColor, fontSize: sizeStyles.fontSize }, textStyle]}>
              {title}
            </Text>
            {icon && iconPosition === 'right' && (
              <Ionicons name={icon} size={sizeStyles.fontSize + 4} color={textColor} style={{ marginLeft: 6 }} />
            )}
          </View>
        )}
      </MotiView>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 3,
  },
  contentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
