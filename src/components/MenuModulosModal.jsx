// src/components/MenuModulosModal.jsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { MotiView } from "moti";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLanguage } from "../constants/LanguageContext";
import { useTheme } from "../constants/ThemeContext";
import GlassCard from "./GlassCard";

export default function MenuModulosModal({ visible, onClose, onSelectModule }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();

  const modulos = [
    {
      id: "dashboard",
      route: "/tabs/dashboard",
      title: t("home") || "Inicio",
      desc: "Panel general y métricas de la clínica",
      icon: "home",
      color: colors.vetPrimaryBlue,
      bg: isDarkMode ? "#0369a1" : colors.vetPrimaryLight,
    },
    {
      id: "clientes",
      route: "/tabs/clientes",
      title: t("clients"),
      desc: "Gestión de tutores y propietarios",
      icon: "people",
      color: "#0284c7",
      bg: isDarkMode ? "#0c4a6e" : "#e0f2fe",
    },
    {
      id: "pacientes",
      route: "/tabs/pacientes",
      title: t("patients"),
      desc: "Caninos, felinos y especies menores",
      icon: "paw",
      color: "#16a34a",
      bg: isDarkMode ? "#064e3b" : "#dcfce7",
    },
    {
      id: "historias",
      route: "/tabs/historias",
      title: t("medicalRecords"),
      desc: "Diagnósticos, antecedentes y dieta",
      icon: "document-text",
      color: "#ea580c",
      bg: isDarkMode ? "#7c2d12" : "#ffedd5",
    },
    {
      id: "citas",
      route: "/tabs/citas",
      title: t("appointments"),
      desc: "Calendario y turnos médicos",
      icon: "calendar",
      color: "#9333ea",
      bg: isDarkMode ? "#581c87" : "#f3e8ff",
    },
    {
      id: "pagos",
      route: "/tabs/pagos",
      title: t("billing"),
      desc: "Facturas, tasa BCV y cobros multipago",
      icon: "cash",
      color: "#0d9488",
      bg: isDarkMode ? "#134e4a" : "#ccfbf1",
    },
    {
      id: "perfil",
      route: "/tabs/perfil",
      title: "Perfil",
      desc: "Datos de cuenta, idioma y modo oscuro",
      icon: "person",
      color: colors.vetPrimaryBlue,
      bg: isDarkMode ? "#334155" : "#f1f5f9",
    },
  ];

  const handleNavigate = (item) => {
    onClose();
    if (onSelectModule) {
      onSelectModule(item.title);
    }
    router.push(item.route);
  };

  return (
    <Modal
      transparent={true}
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View
        style={[
          styles.modalOverlay,
          { paddingBottom: Math.max(insets.bottom + 76, 86) },
        ]}
      >
        <Pressable style={StyleSheet.absoluteFillObject} onPress={onClose} />

        <MotiView
          from={{ opacity: 0, translateY: 25 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: "timing", duration: 220 }}
          style={styles.modalContent}
        >
          <GlassCard solid={true} style={styles.menuContainer}>
            <View
              style={[
                styles.menuHeader,
                { borderBottomColor: colors.borderLight },
              ]}
            >
              <View>
                <Text style={[styles.menuTitle, { color: colors.vetDeepBlue }]}>
                  {t("selectModule")}
                </Text>
                <Text
                  style={[styles.menuSubtitle, { color: colors.textMuted }]}
                >
                  Clínica Veterinaria Ana María Camacaro
                </Text>
              </View>

              <TouchableOpacity
                onPress={onClose}
                style={styles.closeBtn}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons
                  name="close-circle"
                  size={26}
                  color={colors.vetPrimaryBlue}
                />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.scrollList}
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.optionsList}>
                {modulos.map((item) => (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.optionRow,
                      {
                        backgroundColor: isDarkMode ? "#0f172a" : "#f8fafc",
                        borderColor: colors.borderLight,
                      },
                    ]}
                    onPress={() => handleNavigate(item)}
                    activeOpacity={0.75}
                  >
                    <View
                      style={[styles.iconBox, { backgroundColor: item.bg }]}
                    >
                      <Ionicons name={item.icon} size={20} color={item.color} />
                    </View>
                    <View style={styles.textBox}>
                      <Text
                        style={[styles.optionText, { color: colors.textDark }]}
                      >
                        {item.title}
                      </Text>
                      <Text
                        style={[styles.optionDesc, { color: colors.textMuted }]}
                      >
                        {item.desc}
                      </Text>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={16}
                      color={colors.textMuted}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </GlassCard>
        </MotiView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.55)",
    justifyContent: "flex-end",
    paddingHorizontal: 16,
  },
  modalContent: {
    width: "100%",
    maxHeight: "78%",
  },
  menuContainer: {
    padding: 18,
    borderRadius: 24,
  },
  menuHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    borderBottomWidth: 1,
    paddingBottom: 10,
  },
  menuTitle: {
    fontSize: 17,
    fontWeight: "800",
  },
  menuSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  closeBtn: {
    padding: 2,
  },
  scrollList: {
    maxHeight: 420,
  },
  optionsList: {
    gap: 8,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 11,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  textBox: {
    flex: 1,
  },
  optionText: {
    fontSize: 14,
    fontWeight: "700",
  },
  optionDesc: {
    fontSize: 11,
    marginTop: 1,
  },
});
