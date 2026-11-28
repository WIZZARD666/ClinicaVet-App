// src/components/DateTimeField.jsx
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { Calendar } from "react-native-calendars";
import { useTheme } from "../constants/ThemeContext";

const HORAS = [
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "20",
];
const MINUTOS = ["00", "15", "30", "45"];

export default function DateTimeField({
  label,
  value,
  onChange,
  mode = "date", // "date" -> AAAA-MM-DD | "datetime" -> AAAA-MM-DD HH:MM
  placeholder = "Seleccione fecha...",
  error,
}) {
  const { colors, isDarkMode } = useTheme();
  const [open, setOpen] = useState(false);

  const hoy = new Date().toISOString().split("T")[0];
  const partes = (value || "").trim().split(" ");
  const fechaInicial = /^\d{4}-\d{2}-\d{2}$/.test(partes[0]) ? partes[0] : hoy;
  const horaPartes = (partes[1] || "09:00").split(":");

  const [selectedDate, setSelectedDate] = useState(fechaInicial);
  const [selectedHour, setSelectedHour] = useState(horaPartes[0] || "09");
  const [selectedMinute, setSelectedMinute] = useState(horaPartes[1] || "00");

  const handleOpen = () => {
    const p = (value || "").trim().split(" ");
    const f = /^\d{4}-\d{2}-\d{2}$/.test(p[0]) ? p[0] : hoy;
    const h = (p[1] || "09:00").split(":");
    setSelectedDate(f);
    setSelectedHour(h[0] || "09");
    setSelectedMinute(h[1] || "00");
    setOpen(true);
  };

  // Botón rápido para retroceder/avanzar 1 año (muy útil en fecha de nacimiento)
  const shiftYear = (delta) => {
    const [y, m, d] = selectedDate.split("-");
    const newYear = Math.max(1995, Math.min(2035, Number(y) + delta));
    setSelectedDate(`${newYear}-${m}-${d}`);
  };

  const handleConfirm = () => {
    if (mode === "datetime") {
      onChange(`${selectedDate} ${selectedHour}:${selectedMinute}`);
    } else {
      onChange(selectedDate);
    }
    setOpen(false);
  };

  const fieldBg = isDarkMode ? "#0f172a" : "#ffffff";
  const modalBg = isDarkMode ? "#1e293b" : "#ffffff";

  return (
    <View style={styles.container}>
      {label && (
        <Text style={[styles.label, { color: colors.textDark }]}>{label}</Text>
      )}

      <TouchableOpacity
        style={[
          styles.selector,
          {
            backgroundColor: fieldBg,
            borderColor: error ? "#ef4444" : colors.borderLight,
          },
          error && styles.selectorError,
        ]}
        onPress={handleOpen}
        activeOpacity={0.8}
      >
        <Ionicons
          name={mode === "datetime" ? "time-outline" : "calendar-outline"}
          size={19}
          color={colors.vetPrimaryBlue}
          style={{ marginRight: 10 }}
        />
        <Text
          style={[
            styles.selectorText,
            { color: value ? colors.textDark : colors.textMuted },
          ]}
        >
          {value || placeholder}
        </Text>
        <Ionicons name="chevron-down" size={18} color={colors.textMuted} />
      </TouchableOpacity>

      {error && <Text style={styles.errorText}>{error}</Text>}

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <View style={styles.overlay}>
          <View
            style={[
              styles.modalBox,
              {
                backgroundColor: modalBg,
                borderColor: colors.borderLight,
                borderWidth: 1,
              },
            ]}
          >
            {/* Cabecera del selector */}
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.vetDeepBlue }]}>
                {label || "Seleccionar Fecha"}
              </Text>
              <TouchableOpacity onPress={() => setOpen(false)}>
                <Ionicons
                  name="close-circle"
                  size={25}
                  color={colors.vetPrimaryBlue}
                />
              </TouchableOpacity>
            </View>

            {/* Controles rápidos de Año para no deslizar 50 meses */}
            <View
              style={[
                styles.yearBar,
                {
                  backgroundColor: isDarkMode ? "#0f172a" : "#f1f5f9",
                  borderColor: colors.borderLight,
                },
              ]}
            >
              <TouchableOpacity
                style={styles.yearBtn}
                onPress={() => shiftYear(-1)}
              >
                <Ionicons
                  name="chevron-back"
                  size={16}
                  color={colors.vetPrimaryBlue}
                />
                <Text
                  style={[styles.yearBtnText, { color: colors.vetPrimaryBlue }]}
                >
                  -1 Año
                </Text>
              </TouchableOpacity>

              <Text
                style={[styles.selectedPreview, { color: colors.textDark }]}
              >
                {mode === "datetime"
                  ? `${selectedDate} • ${selectedHour}:${selectedMinute}`
                  : selectedDate}
              </Text>

              <TouchableOpacity
                style={styles.yearBtn}
                onPress={() => shiftYear(1)}
              >
                <Text
                  style={[styles.yearBtnText, { color: colors.vetPrimaryBlue }]}
                >
                  +1 Año
                </Text>
                <Ionicons
                  name="chevron-forward"
                  size={16}
                  color={colors.vetPrimaryBlue}
                />
              </TouchableOpacity>
            </View>

            {/* Calendario Visual Táctil */}
            <Calendar
              key={`${selectedDate.slice(0, 7)}-${isDarkMode}`}
              current={selectedDate}
              onDayPress={(day) => setSelectedDate(day.dateString)}
              markedDates={{
                [selectedDate]: {
                  selected: true,
                  selectedColor: colors.vetPrimaryBlue,
                  selectedTextColor: "#ffffff",
                },
              }}
              theme={{
                backgroundColor: modalBg,
                calendarBackground: modalBg,
                textSectionTitleColor: colors.textMuted,
                dayTextColor: colors.textDark,
                todayTextColor: colors.vetPrimaryBlue,
                selectedDayBackgroundColor: colors.vetPrimaryBlue,
                selectedDayTextColor: "#ffffff",
                monthTextColor: colors.vetDeepBlue,
                arrowColor: colors.vetPrimaryBlue,
                textDisabledColor: isDarkMode ? "#475569" : "#cbd5e1",
                textDayFontWeight: "600",
                textMonthFontWeight: "800",
                textDayHeaderFontWeight: "700",
              }}
            />

            {/* Selector táctil de Hora y Minutos (solo si mode="datetime") */}
            {mode === "datetime" && (
              <View style={styles.timeSection}>
                <Text style={[styles.timeLabel, { color: colors.textDark }]}>
                  Hora:
                </Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.chipsRow}
                >
                  {HORAS.map((h) => {
                    const active = h === selectedHour;
                    return (
                      <TouchableOpacity
                        key={h}
                        onPress={() => setSelectedHour(h)}
                        style={[
                          styles.timeChip,
                          {
                            backgroundColor: active
                              ? colors.vetPrimaryBlue
                              : isDarkMode
                                ? "#0f172a"
                                : "#f1f5f9",
                            borderColor: active
                              ? colors.vetPrimaryBlue
                              : colors.borderLight,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.timeChipText,
                            {
                              color: active ? "#ffffff" : colors.textDark,
                            },
                          ]}
                        >
                          {h}:00
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>

                <Text
                  style={[
                    styles.timeLabel,
                    { color: colors.textDark, marginTop: 8 },
                  ]}
                >
                  Minutos:
                </Text>
                <View style={styles.minutesRow}>
                  {MINUTOS.map((m) => {
                    const active = m === selectedMinute;
                    return (
                      <TouchableOpacity
                        key={m}
                        onPress={() => setSelectedMinute(m)}
                        style={[
                          styles.minChip,
                          {
                            backgroundColor: active
                              ? colors.vetPrimaryBlue
                              : isDarkMode
                                ? "#0f172a"
                                : "#f1f5f9",
                            borderColor: active
                              ? colors.vetPrimaryBlue
                              : colors.borderLight,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.timeChipText,
                            {
                              color: active ? "#ffffff" : colors.textDark,
                            },
                          ]}
                        >
                          :{m}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}

            {/* Botones Confirmar / Cancelar */}
            <View style={styles.footerBtns}>
              <TouchableOpacity
                style={[
                  styles.cancelBtn,
                  { borderColor: colors.vetPrimaryBlue },
                ]}
                onPress={() => setOpen(false)}
              >
                <Text
                  style={[
                    styles.cancelBtnText,
                    { color: colors.vetPrimaryBlue },
                  ]}
                >
                  Cancelar
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.confirmBtn,
                  { backgroundColor: colors.vetPrimaryBlue },
                ]}
                onPress={handleConfirm}
              >
                <Ionicons name="checkmark-circle" size={18} color="#ffffff" />
                <Text style={styles.confirmBtnText}>Confirmar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%", marginBottom: 14 },
  label: { fontSize: 14, fontWeight: "600", marginBottom: 6 },
  selector: {
    height: 48,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  selectorError: { borderWidth: 1.5 },
  selectorText: { fontSize: 15, flex: 1 },
  errorText: {
    color: "#ef4444",
    fontSize: 12,
    fontWeight: "600",
    marginTop: 4,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    justifyContent: "center",
    padding: 18,
  },
  modalBox: {
    borderRadius: 20,
    padding: 16,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  modalTitle: { fontSize: 16, fontWeight: "800" },
  yearBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 6,
  },
  yearBtn: { flexDirection: "row", alignItems: "center", gap: 2 },
  yearBtnText: { fontSize: 12, fontWeight: "700" },
  selectedPreview: { fontSize: 13, fontWeight: "800" },
  timeSection: { marginTop: 10 },
  timeLabel: { fontSize: 12, fontWeight: "700", marginBottom: 5 },
  chipsRow: { gap: 6, paddingVertical: 2 },
  timeChip: {
    paddingVertical: 7,
    paddingHorizontal: 11,
    borderRadius: 8,
    borderWidth: 1,
  },
  minutesRow: { flexDirection: "row", gap: 8 },
  minChip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: "center",
  },
  timeChipText: { fontSize: 12, fontWeight: "700" },
  footerBtns: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: "center",
  },
  cancelBtnText: { fontSize: 14, fontWeight: "700" },
  confirmBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },
  confirmBtnText: { color: "#ffffff", fontSize: 14, fontWeight: "700" },
});
