// src/components/MetricCardGrid.jsx
import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';
import { useTheme } from '../constants/ThemeContext';
import { useLanguage } from '../constants/LanguageContext';
import GlassCard from './GlassCard';

export default function MetricCardGrid({ colors: propColors }) {
  const { colors: themeColors, isDarkMode } = useTheme();
  const { t } = useLanguage();
  const colors = propColors || themeColors;

  const metrics = [
    {
      title: t('clients'),
      value: '124',
      icon: 'people',
      color: colors.vetPrimaryBlue,
      bg: isDarkMode ? 'rgba(56, 189, 248, 0.15)' : colors.vetPrimaryLight,
    },
    {
      title: t('patients'),
      value: '185',
      icon: 'paw',
      color: '#16a34a',
      bg: isDarkMode ? 'rgba(34, 197, 94, 0.15)' : '#dcfce7',
    },
    {
      title: t('activeAppointments'),
      value: '6',
      icon: 'calendar-clear',
      color: '#9333ea',
      bg: isDarkMode ? 'rgba(168, 85, 247, 0.15)' : '#f3e8ff',
    },
    {
      title: t('monthlyIncome'),
      value: '$2,480',
      icon: 'cash',
      color: '#0d9488',
      bg: isDarkMode ? 'rgba(13, 148, 136, 0.15)' : '#ccfbf1',
    },
  ];

  return (
    <View style={styles.gridContainer}>
      {metrics.map((item, index) => (
        <MotiView
          key={item.title}
          from={{ opacity: 0, scale: 0.95, translateY: 10 }}
          animate={{ opacity: 1, scale: 1, translateY: 0 }}
          transition={{ type: 'timing', duration: 250, delay: index * 60 }}
          style={styles.statWrapper}
        >
          <GlassCard style={styles.statBox}>
            <View style={[styles.iconPill, { backgroundColor: item.bg }]}>
              <Ionicons name={item.icon} size={20} color={item.color} />
            </View>
            <Text style={[styles.statNumber, { color: colors.vetDeepBlue }]}>
              {item.value}
            </Text>
            <Text style={[styles.statLabel, { color: colors.textMuted }]}>
              {item.title}
            </Text>
          </GlassCard>
        </MotiView>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statWrapper: {
    width: '48%',
    marginBottom: 12,
  },
  statBox: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    alignItems: 'center',
    borderRadius: 20,
  },
  iconPill: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
    textAlign: 'center',
  },
});
