// src/app/citas.jsx
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Calendar } from "react-native-calendars";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import CitaModal from "../../components/CitaModal";
import DashboardHeader from "../../components/DashboardHeader";
import GlassCard from "../../components/GlassCard";
import MenuModulosModal from "../../components/MenuModulosModal";
import ScrollRefresh from "../../components/ScrollRefresh";
import StatusBadge from "../../components/StatusBadge";
import { useLanguage } from "../../constants/LanguageContext";
import { useTheme } from "../../constants/ThemeContext";
import { useRefresh } from "../../hooks/useRefresh";
import { agregarCita, editarCita, eliminarCita } from "../../store/citasSlice";

export default function CitasScreen() {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();
  const dispatch = useDispatch();

  const citas = useSelector((state) => state.citas.lista);
  const doctores = useSelector((state) => state.citas.doctores);
  const pacientes = useSelector((state) => state.pacientes.lista);

  const [selectedDate, setSelectedDate] = useState("2026-11-26");
  const [modalVisible, setModalVisible] = useState(false);
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [editingAppt, setEditingAppt] = useState(null);

  const { refreshing, onRefresh } = useRefresh(async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
  });

  // Marcamos en el calendario todos los días que tienen citas programadas
  const markedDates = useMemo(() => {
    const marks = {};
    citas.forEach((c) => {
      const fechaSolo = (c.fecha_hora_inicio || "").split(" ")[0];
      if (fechaSolo) {
        marks[fechaSolo] = {
          marked: true,
          dotColor: c.estado === "Pagada" ? "#10b981" : colors.vetPrimaryBlue,
        };
      }
    });
    marks[selectedDate] = {
      ...(marks[selectedDate] || {}),
      selected: true,
      selectedColor: colors.vetPrimaryBlue,
    };
    return marks;
  }, [citas, selectedDate, colors.vetPrimaryBlue]);

  // Citas del día seleccionado (o todas si no hay filtro)
  const citasDelDia = useMemo(() => {
    return citas.filter((c) =>
      (c.fecha_hora_inicio || "").startsWith(selectedDate),
    );
  }, [citas, selectedDate]);

  const handleSaveAppointment = (formData) => {
    if (editingAppt) {
      dispatch(editarCita(formData));
    } else {
      dispatch(agregarCita(formData));
      const nuevaFecha = (formData.fecha_hora_inicio || "").split(" ")[0];
      if (nuevaFecha) setSelectedDate(nuevaFecha);
    }
  };

  const handleDelete = (cita) => {
    const msg = `¿Desea eliminar la cita "${cita.title}"?`;
    if (Platform.OS === "web") {
      if (window.confirm(msg)) dispatch(eliminarCita(cita.id));
      return;
    }
    Alert.alert("Eliminar Cita", msg, [
      { text: "No", style: "cancel" },
      {
        text: "Sí, Eliminar",
        style: "destructive",
        onPress: () => dispatch(eliminarCita(cita.id)),
      },
    ]);
  };

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={[styles.container, { backgroundColor: colors.vetLightBg }]}
    >
      <View style={styles.headerContainer}>
        <DashboardHeader onOpenMenu={() => setMenuModalVisible(true)} />
      </View>

      <ScrollRefresh
        refreshing={refreshing}
        onRefresh={onRefresh}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.topRow}>
          <View>
            <Text style={[styles.welcomeTitle, { color: colors.vetDeepBlue }]}>
              {t("appointments")}
            </Text>
            <Text style={[styles.welcomeSubtitle, { color: colors.textMuted }]}>
              Calendario médico y agendamiento
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.addBtn, { backgroundColor: colors.vetPrimaryBlue }]}
            onPress={() => {
              setEditingAppt(null);
              setModalVisible(true);
            }}
          >
            <Ionicons name="add" size={20} color="#fff" />
            <Text style={styles.addBtnText}>Nueva Cita</Text>
          </TouchableOpacity>
        </View>

        {/* Calendario npm (react-native-calendars) */}
        <GlassCard style={styles.calendarCard}>
          <Calendar
            current={selectedDate}
            onDayPress={(day) => setSelectedDate(day.dateString)}
            markedDates={markedDates}
            theme={{
              backgroundColor: "transparent",
              calendarBackground: "transparent",
              textSectionTitleColor: colors.textMuted,
              selectedDayBackgroundColor: colors.vetPrimaryBlue,
              selectedDayTextColor: "#ffffff",
              todayTextColor: colors.vetPrimaryBlue,
              dayTextColor: colors.textDark,
              arrowColor: colors.vetPrimaryBlue,
              monthTextColor: colors.vetDeepBlue,
              textMonthFontWeight: "800",
            }}
          />
        </GlassCard>

        <Text style={[styles.sectionTitle, { color: colors.vetDeepBlue }]}>
          Citas para el {selectedDate} ({citasDelDia.length})
        </Text>

        {citasDelDia.length === 0 ? (
          <GlassCard style={styles.emptyCard}>
            <Text style={{ color: colors.textMuted, textAlign: "center" }}>
              No hay citas agendadas para esta fecha. Presiona "Nueva Cita" para
              registrar una.
            </Text>
          </GlassCard>
        ) : (
          citasDelDia.map((item) => {
            const paciente = pacientes.find(
              (p) => String(p.id) === String(item.id_paciente),
            );
            const doctor = doctores.find(
              (d) => String(d.id) === String(item.id_doctor),
            );

            return (
              <GlassCard key={item.id} style={styles.citaCard}>
                <View style={styles.citaHeader}>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={[styles.citaTitle, { color: colors.textDark }]}
                    >
                      {item.title}
                    </Text>
                    <Text
                      style={[
                        styles.citaSub,
                        { color: colors.vetSecondaryBlue },
                      ]}
                    >
                      🐾{" "}
                      {paciente
                        ? `${paciente.nombre} (${paciente.especie})`
                        : "Paciente"}{" "}
                      • {doctor?.nombre || "Doctor"}
                    </Text>
                  </View>
                  <StatusBadge status={item.estado} />
                </View>

                <Text style={[styles.motivoText, { color: colors.textMuted }]}>
                  {item.motivo_breve}
                </Text>

                <View style={styles.citaFooter}>
                  <Text style={[styles.timePrice, { color: colors.textDark }]}>
                    🕒 {item.fecha_hora_inicio.split(" ")[1]} -{" "}
                    {item.fecha_hora_fin.split(" ")[1]} | 💵 ${item.precio_usd}{" "}
                    USD
                  </Text>

                  <View style={styles.actions}>
                    <TouchableOpacity
                      style={[
                        styles.miniBtn,
                        { backgroundColor: isDarkMode ? "#1e3a8a" : "#e0f2fe" },
                      ]}
                      onPress={() => {
                        setEditingAppt(item);
                        setModalVisible(true);
                      }}
                    >
                      <Ionicons
                        name="pencil-outline"
                        size={16}
                        color={colors.vetPrimaryBlue}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.miniBtn,
                        { backgroundColor: isDarkMode ? "#7f1d1d" : "#fee2e2" },
                      ]}
                      onPress={() => handleDelete(item)}
                    >
                      <Ionicons
                        name="trash-outline"
                        size={16}
                        color={colors.vetDangerRed}
                      />
                    </TouchableOpacity>
                  </View>
                </View>
              </GlassCard>
            );
          })
        )}
      </ScrollRefresh>

      <CitaModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSaveAppointment}
        initialData={editingAppt}
      />

      <MenuModulosModal
        visible={menuModalVisible}
        onClose={() => setMenuModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerContainer: { paddingHorizontal: 20, paddingTop: 8 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 110 },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  welcomeTitle: { fontSize: 23, fontWeight: "800" },
  welcomeSubtitle: { fontSize: 13, fontWeight: "600" },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 4,
  },
  addBtnText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  calendarCard: { padding: 8, borderRadius: 18, marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: "800", marginBottom: 10 },
  emptyCard: { padding: 20, borderRadius: 14 },
  citaCard: { padding: 14, borderRadius: 16, marginBottom: 10 },
  citaHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  citaTitle: { fontSize: 16, fontWeight: "800" },
  citaSub: { fontSize: 12, fontWeight: "600", marginTop: 2 },
  motivoText: { fontSize: 13, marginTop: 6 },
  citaFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "rgba(148, 163, 184, 0.2)",
  },
  timePrice: { fontSize: 12, fontWeight: "700" },
  actions: { flexDirection: "row", gap: 8 },
  miniBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});
