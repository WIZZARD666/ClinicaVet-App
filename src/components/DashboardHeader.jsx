// src/components/DashboardHeader.jsx
import React from 'react';
import { StyleSheet, View, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';
import { useTheme } from '../constants/ThemeContext';
import { useLanguage } from '../constants/LanguageContext';

export default function DashboardHeader({ onOpenMenu }) {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();

  return (
    <MotiView
      from={{ opacity: 0, translateY: -8 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 300 }}
      style={styles.headerRow}
    >
      {/* Botón de Menú Hamburguesa a la izquierda */}
      <TouchableOpacity
        onPress={onOpenMenu}
        style={[
          styles.iconButton,
          {
            backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
            borderColor: colors.borderLight,
            shadowColor: colors.vetDeepBlue,
          },
        ]}
        activeOpacity={0.7}
      >
        <Ionicons name="menu" size={24} color={colors.vetPrimaryBlue} />
      </TouchableOpacity>

      {/* Botones de acción a la derecha (Ayuda y Notificaciones) */}
      <View style={styles.headerActions}>
        <TouchableOpacity
          onPress={() =>
            Alert.alert(
              t('helpCenter') || 'Centro de Ayuda',
              'Panel de control veterinario de la Clínica Dra. Ana María Camacaro. Gestiona tus citas, historias médicas y pacientes fácilmente.'
            )
          }
          style={[
            styles.iconButton,
            {
              backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
              borderColor: colors.borderLight,
              shadowColor: colors.vetDeepBlue,
            },
          ]}
          activeOpacity={0.7}
        >
          <Ionicons name="help-circle-outline" size={22} color={colors.vetPrimaryBlue} />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            Alert.alert(
              'Notificaciones',
              'No tienes alertas médicas pendientes. Todas las historias están al día.'
            )
          }
          style={[
            styles.iconButton,
            {
              backgroundColor: isDarkMode ? '#1e293b' : '#ffffff',
              borderColor: colors.borderLight,
              shadowColor: colors.vetDeepBlue,
            },
          ]}
          activeOpacity={0.7}
        >
          <Ionicons name="notifications-outline" size={22} color={colors.vetPrimaryBlue} />
        </TouchableOpacity>
      </View>
    </MotiView>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 4,
    paddingHorizontal: 2,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.2,
    elevation: 3,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
});
