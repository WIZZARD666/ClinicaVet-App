// src/app/tabs/modulos.jsx
import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { MotiView } from 'moti';
import { useTheme } from '../../constants/ThemeContext';
import { useLanguage } from '../../constants/LanguageContext';
import GlassCard from '../../components/GlassCard';
import ScrollRefresh from '../../components/ScrollRefresh';

export default function ModulosTabScreen() {
  const router = useRouter();
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();

  const modulos = [
    {
      id: 'clientes',
      route: '/tabs/clientes',
      title: t('clients'),
      desc: 'Base de datos de tutores, datos de contacto y direcciones.',
      icon: 'people',
      color: '#0284c7',
      bg: isDarkMode ? '#0c4a6e' : '#e0f2fe',
    },
    {
      id: 'pacientes',
      route: '/tabs/pacientes',
      title: t('patients'),
      desc: 'Fichas clínicas de caninos, felinos, razas y microchips.',
      icon: 'paw',
      color: '#16a34a',
      bg: isDarkMode ? '#064e3b' : '#dcfce7',
    },
    {
      id: 'citas',
      route: '/tabs/citas',
      title: t('appointments'),
      desc: 'Calendario interactivo, agenda médica y turnos asignados.',
      icon: 'calendar',
      color: '#9333ea',
      bg: isDarkMode ? '#581c87' : '#f3e8ff',
    },
    {
      id: 'historias',
      route: '/tabs/historias',
      title: t('medicalRecords'),
      desc: 'Historial de consultas, tratamientos, recetas y evolución.',
      icon: 'document-text',
      color: '#ea580c',
      bg: isDarkMode ? '#7c2d12' : '#ffedd5',
    },
    {
      id: 'pagos',
      route: '/tabs/pagos',
      title: t('billing'),
      desc: 'Facturas, recibos de caja, pagos en USD, Bs. y reportes.',
      icon: 'cash',
      color: '#0d9488',
      bg: isDarkMode ? '#134e4a' : '#ccfbf1',
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.vetLightBg }]}>
      <ScrollRefresh contentContainerStyle={styles.scrollContent}>
        <MotiView
          from={{ opacity: 0, translateY: -10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 300 }}
        >
          <Text style={[styles.title, { color: colors.vetDeepBlue }]}>
            {t('modules')} Clínicos y Administrativos
          </Text>
          <Text style={[styles.subtitle, { color: colors.textMuted }]}>
            Selecciona un área de trabajo para acceder a sus registros
          </Text>
        </MotiView>

        <View style={styles.grid}>
          {modulos.map((item, index) => (
            <MotiView
              key={item.id}
              from={{ opacity: 0, translateY: 15 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: 'timing', duration: 300, delay: index * 60 }}
            >
              <TouchableOpacity
                onPress={() => router.push(item.route)}
                activeOpacity={0.8}
              >
                <GlassCard style={styles.moduleCard}>
                  <View style={styles.cardHeader}>
                    <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
                      <Ionicons name={item.icon} size={24} color={item.color} />
                    </View>
                    <Ionicons name="arrow-forward" size={18} color={colors.textMuted} />
                  </View>

                  <Text style={[styles.moduleTitle, { color: colors.textDark }]}>
                    {item.title}
                  </Text>
                  <Text style={[styles.moduleDesc, { color: colors.textMuted }]}>
                    {item.desc}
                  </Text>
                </GlassCard>
              </TouchableOpacity>
            </MotiView>
          ))}
        </View>
      </ScrollRefresh>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 95,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 13,
    marginTop: 4,
    marginBottom: 16,
  },
  grid: {
    gap: 12,
  },
  moduleCard: {
    padding: 18,
    borderRadius: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moduleTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
  },
  moduleDesc: {
    fontSize: 12,
    lineHeight: 17,
  },
});
