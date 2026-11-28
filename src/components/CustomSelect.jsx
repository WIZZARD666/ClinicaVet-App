// src/components/CustomSelect.jsx
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../constants/ThemeContext";

export default function CustomSelect({
  label,
  value,
  options = [],
  onSelect,
  placeholder = "Seleccione una opción",
  error,
}) {
  const { colors, isDarkMode } = useTheme();
  const [open, setOpen] = useState(false);

  const selectedOption = options.find(
    (opt) => String(opt.value) === String(value),
  );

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
        onPress={() => setOpen(true)}
        activeOpacity={0.8}
      >
        <Text
          style={[
            styles.selectorText,
            { color: selectedOption ? colors.textDark : colors.textMuted },
          ]}
          numberOfLines={1}
        >
          {selectedOption ? selectedOption.label : placeholder}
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
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setOpen(false)}
        >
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
            <Text style={[styles.modalTitle, { color: colors.vetDeepBlue }]}>
              {label || placeholder}
            </Text>
            <FlatList
              data={options}
              keyExtractor={(item) => String(item.value)}
              renderItem={({ item }) => {
                const isSelected = String(item.value) === String(value);
                return (
                  <TouchableOpacity
                    style={[
                      styles.optionItem,
                      { borderBottomColor: colors.borderLight },
                      isSelected && {
                        backgroundColor: isDarkMode
                          ? "rgba(14, 165, 233, 0.18)"
                          : "#eff6ff",
                        borderRadius: 8,
                      },
                    ]}
                    onPress={() => {
                      onSelect(item.value);
                      setOpen(false);
                    }}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        { color: colors.textDark },
                        isSelected && {
                          color: colors.vetPrimaryBlue,
                          fontWeight: "700",
                        },
                      ]}
                    >
                      {item.label}
                    </Text>
                    {isSelected && (
                      <Ionicons
                        name="checkmark"
                        size={18}
                        color={colors.vetPrimaryBlue}
                      />
                    )}
                  </TouchableOpacity>
                );
              }}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%", marginBottom: 14 },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  selector: {
    height: 48,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    padding: 24,
  },
  modalBox: {
    borderRadius: 16,
    padding: 16,
    maxHeight: "60%",
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 12,
  },
  optionItem: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  optionText: { fontSize: 15 },
});
