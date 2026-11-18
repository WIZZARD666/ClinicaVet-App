// src/components/GlassCard.jsx
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { MotiView } from 'moti';
import { useTheme } from '../constants/ThemeContext';

export default function GlassCard({ children, style, animated = false, delay = 0 }) {
  const { colors, isDarkMode } = useTheme();

  const cardStyle = [
    styles.card,
    {
      backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.88)' : 'rgba(255, 255, 255, 0.88)',
      borderColor: isDarkMode ? 'rgba(51, 65, 85, 0.8)' : 'rgba(255, 255, 255, 0.7)',
      shadowColor: isDarkMode ? '#000000' : colors.vetDeepBlue,
    },
    style,
  ];

  if (animated) {
    return (
      <MotiView
        from={{ opacity: 0, translateY: 12, scale: 0.98 }}
        animate={{ opacity: 1, translateY: 0, scale: 1 }}
        transition={{ type: 'timing', duration: 380, delay }}
        style={cardStyle}
      >
        {children}
      </MotiView>
    );
  }

  return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 4,
  },
});
