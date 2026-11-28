// src/app/tabs/dashboard.jsx
import { Ionicons } from "@expo/vector-icons";
import { AnimatePresence, MotiView } from "moti";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DashboardHeader from "../../components/DashboardHeader";
import DashboardSkeleton from "../../components/DashboardSkeleton";
import GlassCard from "../../components/GlassCard";
import MenuModulosModal from "../../components/MenuModulosModal";
import MetricCardGrid from "../../components/MetricCardGrid";
import ScrollRefresh from "../../components/ScrollRefresh";
import { useLanguage } from "../../constants/LanguageContext";
import { useTheme } from "../../constants/ThemeContext";
import { useRefresh } from "../../hooks/useRefresh";

export default function DashboardScreen() {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // Simulación de carga inicial de datos de la clínica con Skeleton Loader
  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialLoading(false);
    }, 850);
    return () => clearTimeout(timer);
  }, []);

  // Hook reutilizable de Pull-to-Refresh
  const { refreshing, onRefresh } = useRefresh(async () => {
    // Simula recarga de métricas y citas del servidor
    await new Promise((resolve) => setTimeout(resolve, 1000));
  });

  // Saludo dinámico según la hora del día
  const currentHour = new Date().getHours();
  let greeting = t("welcomeBack");
  if (currentHour < 12) greeting = t("goodMorning");
  else if (currentHour < 18) greeting = t("goodAfternoon");
  else greeting = t("goodEvening");

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={[styles.container, { backgroundColor: colors.vetLightBg }]}
    >
      {/* 1. Header Superior: Únicamente Hamburguesa a la izquierda y Ayuda/Notificaciones a la derecha */}
      <View style={styles.headerContainer}>
        <DashboardHeader onOpenMenu={() => setMenuModalVisible(true)} />
      </View>

      {/* 2. Contenedor con Pull-to-Refresh Componentizado */}
      <ScrollRefresh
        refreshing={refreshing}
        onRefresh={onRefresh}
        contentContainerStyle={styles.scrollContent}
      >
        <AnimatePresence>
          {initialLoading ? (
            // Skeleton Loader animado con Moti para carga inicial
            <DashboardSkeleton key="skeleton" />
          ) : (
            // Contenido Real con animación suave de entrada
            <MotiView
              key="content"
              from={{ opacity: 0, translateY: 10 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ type: "timing", duration: 350 }}
            >
              {/* 3. Saludo Principal en el cuerpo de la vista */}
              <View style={styles.welcomeSection}>
                <Text
                  style={[styles.welcomeSubtitle, { color: colors.textMuted }]}
                >
                  {greeting},
                </Text>
                <Text
                  style={[styles.welcomeTitle, { color: colors.vetDeepBlue }]}
                >
                  {t("doctorTitle")}
                </Text>
              </View>

              {/* 4. Tarjeta Destacada: Próxima Cita en Agenda */}
              <GlassCard
                style={[
                  styles.heroCard,
                  { borderColor: colors.vetPrimaryBlue },
                ]}
              >
                <View
                  style={[
                    styles.heroBadge,
                    {
                      backgroundColor: isDarkMode
                        ? "#0369a1"
                        : colors.vetPrimaryLight,
                    },
                  ]}
                >
                  <Ionicons
                    name="flash"
                    size={13}
                    color={isDarkMode ? "#ffffff" : colors.vetPrimaryBlue}
                  />
                  <Text
                    style={[
                      styles.heroBadgeText,
                      { color: isDarkMode ? "#ffffff" : colors.vetPrimaryBlue },
                    ]}
                  >
                    {t("nextAppointment")}
                  </Text>
                </View>

                <Text style={[styles.heroPatient, { color: colors.textDark }]}>
                  Firulais{" "}
                  <Text
                    style={[styles.heroSpecies, { color: colors.textMuted }]}
                  >
                    (Canino - Golden Retriever)
                  </Text>
                </Text>
                <Text style={[styles.heroOwner, { color: colors.textMuted }]}>
                  {t("owner")}: Carlos Pérez • Motivo: Control Post-Quirúrgico
                </Text>

                <View
                  style={[
                    styles.timeRow,
                    { borderTopColor: colors.borderLight },
                  ]}
                >
                  <View style={styles.timeBadge}>
                    <Ionicons
                      name="time"
                      size={14}
                      color={colors.vetPrimaryBlue}
                    />
                    <Text
                      style={[
                        styles.timeText,
                        { color: colors.vetSecondaryBlue },
                      ]}
                    >
                      10:30 AM - Hoy
                    </Text>
                  </View>
                  <View
                    style={[
                      styles.statusChip,
                      {
                        backgroundColor: isDarkMode
                          ? "rgba(34, 197, 94, 0.2)"
                          : "#dcfce7",
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusChipText,
                        { color: isDarkMode ? "#4ade80" : "#15803d" },
                      ]}
                    >
                      {t("confirmed")}
                    </Text>
                  </View>
                </View>
              </GlassCard>

              {/* 5. Métricas Generales */}
              <Text
                style={[styles.sectionTitle, { color: colors.vetDeepBlue }]}
              >
                {t("generalMetrics")}
              </Text>
              <MetricCardGrid colors={colors} />

              {/* 6. Tarjeta de Resumen de Eficiencia */}
              <GlassCard
                style={[
                  styles.fullBannerCard,
                  {
                    backgroundColor: isDarkMode
                      ? "rgba(3, 105, 161, 0.22)"
                      : "rgba(230, 247, 255, 0.75)",
                  },
                ]}
              >
                <View style={styles.bannerContent}>
                  <View
                    style={[
                      styles.bannerIconBox,
                      {
                        backgroundColor: isDarkMode
                          ? "#0369a1"
                          : colors.vetPrimaryLight,
                      },
                    ]}
                  >
                    <Ionicons
                      name="stats-chart"
                      size={24}
                      color={colors.vetPrimaryBlue}
                    />
                  </View>
                  <View style={{ flex: 1, marginLeft: 14 }}>
                    <Text
                      style={[
                        styles.bannerTitle,
                        { color: colors.vetDeepBlue },
                      ]}
                    >
                      {t("efficiencyTitle")}
                    </Text>
                    <Text
                      style={[
                        styles.bannerSubtitle,
                        { color: colors.textMuted },
                      ]}
                    >
                      {t("efficiencySubtitle")}
                    </Text>
                  </View>
                </View>
              </GlassCard>
            </MotiView>
          )}
        </AnimatePresence>
      </ScrollRefresh>

      {/* Modal Desplegable del Menú Hamburguesa */}
      <MenuModulosModal
        visible={menuModalVisible}
        onClose={() => setMenuModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 110,
  },
  welcomeSection: {
    marginBottom: 18,
    paddingHorizontal: 2,
  },
  welcomeSubtitle: {
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  welcomeTitle: {
    fontSize: 23,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  heroCard: {
    borderWidth: 1.5,
    marginBottom: 20,
    borderRadius: 22,
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    alignSelf: "flex-start",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  heroBadgeText: {
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  heroPatient: {
    fontSize: 19,
    fontWeight: "800",
  },
  heroSpecies: {
    fontSize: 13,
    fontWeight: "normal",
  },
  heroOwner: {
    fontSize: 13,
    marginTop: 3,
    marginBottom: 12,
  },
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    paddingTop: 10,
  },
  timeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  timeText: {
    fontSize: 13,
    fontWeight: "700",
  },
  statusChip: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  statusChipText: {
    fontSize: 11,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    marginBottom: 12,
    paddingHorizontal: 2,
    letterSpacing: -0.2,
  },
  fullBannerCard: {
    marginTop: 8,
    marginBottom: 10,
    borderRadius: 20,
  },
  bannerContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  bannerIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  bannerTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  bannerSubtitle: {
    fontSize: 12,
    marginTop: 3,
    lineHeight: 17,
  },
});
