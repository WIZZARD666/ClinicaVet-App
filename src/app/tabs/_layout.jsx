// src/app/tabs/_layout.jsx
import React from 'react';
import { Tabs } from 'expo-router';
import { StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../constants/ThemeContext';
import { useLanguage } from '../../constants/LanguageContext';

export default function TabLayout() {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: [
          styles.tabBar,
          {
            backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.94)' : 'rgba(255, 255, 255, 0.94)',
            borderColor: colors.borderLight,
            shadowColor: colors.vetDeepBlue,
          },
        ],
        tabBarActiveTintColor: colors.vetPrimaryBlue,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      {/* 1. Inicio (Tab principal izquierdo) */}
      <Tabs.Screen
        name="dashboard"
        options={{
          title: t('home'),
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home' : 'home-outline'} size={24} color={color} />
          ),
        }}
      />

      {/* 2. Ajustes (Tab principal derecho) */}
      <Tabs.Screen
        name="ajustes"
        options={{
          title: t('settings'),
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'settings' : 'settings-outline'} size={22} color={color} />
          ),
        }}
      />

      {/* Rutas de módulos navegables desde el menú lateral / acceso rápido */}
      <Tabs.Screen name="modulos" options={{ href: null }} />
      <Tabs.Screen name="clientes" options={{ href: null }} />
      <Tabs.Screen name="pacientes" options={{ href: null }} />
      <Tabs.Screen name="citas" options={{ href: null }} />
      <Tabs.Screen name="historias" options={{ href: null }} />
      <Tabs.Screen name="pagos" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 16,
    left: 40,
    right: 40,
    elevation: 12,
    borderRadius: 24,
    height: 65,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
});
