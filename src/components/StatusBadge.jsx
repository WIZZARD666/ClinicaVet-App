// src/components/StatusBadge.jsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../constants/ThemeContext';

export default function StatusBadge({ status, label, color, bg, size = 'sm' }) {
  const { colors, isDarkMode } = useTheme();

  // Mapeo automático de estados médicos / administrativos comunes
  const statusKey = (status || label || '').toLowerCase();

  let resolvedBg = isDarkMode ? 'rgba(56, 189, 248, 0.15)' : '#e0f2fe';
  let resolvedColor = colors.vetPrimaryBlue;

  if (statusKey.includes('confirm') || statusKey.includes('pagad') || statusKey.includes('activ') || statusKey.includes('complet')) {
    resolvedBg = isDarkMode ? 'rgba(34, 197, 94, 0.2)' : '#dcfce7';
    resolvedColor = isDarkMode ? '#4ade80' : '#15803d';
  } else if (statusKey.includes('pend') || statusKey.includes('espera') || statusKey.includes('proceso')) {
    resolvedBg = isDarkMode ? 'rgba(251, 191, 36, 0.2)' : '#fef3c7';
    resolvedColor = isDarkMode ? '#fde047' : '#b45309';
  } else if (statusKey.includes('cancel') || statusKey.includes('deuda') || statusKey.includes('urgente') || statusKey.includes('inactiv')) {
    resolvedBg = isDarkMode ? 'rgba(248, 113, 113, 0.2)' : '#fee2e2';
    resolvedColor = isDarkMode ? '#f87171' : '#b91c1c';
  } else if (statusKey.includes('cirug')) {
    resolvedBg = isDarkMode ? 'rgba(168, 85, 247, 0.2)' : '#f3e8ff';
    resolvedColor = isDarkMode ? '#c084fc' : '#7e22ce';
  } else if (statusKey.includes('vacun')) {
    resolvedBg = isDarkMode ? 'rgba(14, 165, 233, 0.2)' : '#e0f2fe';
    resolvedColor = isDarkMode ? '#38bdf8' : '#0284c7';
  }

  if (bg) resolvedBg = bg;
  if (color) resolvedColor = color;

  const isSmall = size === 'sm';

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: resolvedBg,
          paddingVertical: isSmall ? 3 : 5,
          paddingHorizontal: isSmall ? 8 : 12,
          borderRadius: 8,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: resolvedColor,
            fontSize: isSmall ? 11 : 12,
          },
        ]}
      >
        {label || status}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});
