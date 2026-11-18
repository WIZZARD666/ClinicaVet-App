// src/components/ScrollRefresh.jsx
import React from 'react';
import { ScrollView, RefreshControl, StyleSheet } from 'react-native';
import { useTheme } from '../constants/ThemeContext';

/**
 * Componente modular ScrollRefresh para envolver vistas con Pull-to-Refresh y diseño limpio.
 */
export default function ScrollRefresh({
  children,
  refreshing = false,
  onRefresh,
  contentContainerStyle,
  style,
  showsVerticalScrollIndicator = false,
  ...restProps
}) {
  const { colors, isDarkMode } = useTheme();

  return (
    <ScrollView
      style={[styles.container, style]}
      contentContainerStyle={[styles.contentContainer, contentContainerStyle]}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.vetPrimaryBlue}
            colors={[colors.vetPrimaryBlue, colors.vetSecondaryBlue]}
            progressBackgroundColor={isDarkMode ? '#1e293b' : '#ffffff'}
          />
        ) : undefined
      }
      {...restProps}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 90,
  },
});
