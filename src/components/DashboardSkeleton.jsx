// src/components/DashboardSkeleton.jsx
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Skeleton } from 'moti/skeleton';
import { MotiView } from 'moti';
import { useTheme } from '../constants/ThemeContext';
import GlassCard from './GlassCard';

export default function DashboardSkeleton() {
  const { isDarkMode } = useTheme();
  const colorMode = isDarkMode ? 'dark' : 'light';

  return (
    <MotiView
      from={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ type: 'timing', duration: 250 }}
      style={styles.container}
    >
      <Skeleton.Group show={true}>
        {/* 1. Saludo Skeleton */}
        <View style={styles.welcomeSection}>
          <Skeleton colorMode={colorMode} width={120} height={16} radius={6} />
          <View style={{ height: 8 }} />
          <Skeleton colorMode={colorMode} width={240} height={28} radius={8} />
        </View>

        {/* 2. Tarjeta Hero Skeleton */}
        <GlassCard style={styles.heroCard}>
          <Skeleton colorMode={colorMode} width={140} height={20} radius={6} />
          <View style={{ height: 12 }} />
          <Skeleton colorMode={colorMode} width="70%" height={26} radius={6} />
          <View style={{ height: 8 }} />
          <Skeleton colorMode={colorMode} width="50%" height={16} radius={6} />
          <View style={{ height: 16 }} />
          <View style={styles.heroFooter}>
            <Skeleton colorMode={colorMode} width={130} height={18} radius={6} />
            <Skeleton colorMode={colorMode} width={80} height={22} radius={6} />
          </View>
        </GlassCard>

        {/* 3. Título de Métricas */}
        <View style={{ marginBottom: 12 }}>
          <Skeleton colorMode={colorMode} width={160} height={20} radius={6} />
        </View>

        {/* 4. Grid de Métricas (2x2) */}
        <View style={styles.metricsGrid}>
          {[1, 2, 3, 4].map((item) => (
            <GlassCard key={item} style={styles.metricCard}>
              <View style={styles.metricHeader}>
                <Skeleton colorMode={colorMode} width={34} height={34} radius={10} />
                <Skeleton colorMode={colorMode} width={45} height={16} radius={6} />
              </View>
              <View style={{ height: 12 }} />
              <Skeleton colorMode={colorMode} width="80%" height={24} radius={6} />
              <View style={{ height: 6 }} />
              <Skeleton colorMode={colorMode} width="60%" height={14} radius={6} />
            </GlassCard>
          ))}
        </View>

        {/* 5. Banner de Eficiencia */}
        <GlassCard style={styles.bannerCard}>
          <View style={styles.bannerRow}>
            <Skeleton colorMode={colorMode} width={40} height={40} radius={12} />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Skeleton colorMode={colorMode} width="60%" height={18} radius={6} />
              <View style={{ height: 8 }} />
              <Skeleton colorMode={colorMode} width="90%" height={14} radius={6} />
            </View>
          </View>
        </GlassCard>
      </Skeleton.Group>
    </MotiView>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  welcomeSection: {
    marginBottom: 20,
    paddingHorizontal: 2,
  },
  heroCard: {
    marginBottom: 20,
    padding: 16,
  },
  heroFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 12,
  },
  metricCard: {
    width: '48%',
    padding: 14,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerCard: {
    marginTop: 4,
    marginBottom: 10,
    padding: 16,
  },
  bannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
