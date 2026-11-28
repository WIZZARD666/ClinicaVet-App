// src/app/tabs/perfil.jsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { MotiView } from "moti";
import { useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import CambiarClaveModal from "../../components/CambiarClaveModal";
import EditarPerfilModal from "../../components/EditarPerfilModal";
import GlassCard from "../../components/GlassCard";
import ScrollRefresh from "../../components/ScrollRefresh";
import { useLanguage } from "../../constants/LanguageContext";
import { useTheme } from "../../constants/ThemeContext";
import {
  actualizarPerfil,
  cambiarClavePerfil,
  cerrarSesion,
} from "../../store/authSlice";

export default function PerfilScreen() {
  const router = useRouter();
  const { isDarkMode, toggleTheme, colors } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const dispatch = useDispatch();
  const usuarioActivo = useSelector((state) => state.auth.usuarioActivo);

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [claveModalVisible, setClaveModalVisible] = useState(false);

  const notify = (titulo, mensaje) => {
    if (Platform.OS === "web") {
      window.alert(`${titulo}: ${mensaje}`);
    } else {
      Alert.alert(titulo, mensaje);
    }
  };

  const handleSavePerfil = (datos) => {
    dispatch(actualizarPerfil(datos));
    notify(
      "Perfil Actualizado",
      "Tus datos personales se guardaron correctamente.",
    );
  };

  const handleSaveClave = (nuevaClave) => {
    dispatch(cambiarClavePerfil({ nuevaClave }));
    notify(
      "Contraseña Actualizada",
      "Tu contraseña ha sido cambiada con éxito.",
    );
  };

  const handleLogout = () => {
    if (Platform.OS === "web") {
      const confirmar = window.confirm(
        t("logoutConfirm") || "¿Desea cerrar sesión?",
      );
      if (confirmar) {
        dispatch(cerrarSesion());
        router.replace("/");
      }
      return;
    }

    Alert.alert(t("logout"), t("logoutConfirm"), [
      { text: t("cancel"), style: "cancel" },
      {
        text: t("logout"),
        style: "destructive",
        onPress: () => {
          dispatch(cerrarSesion());
          router.replace("/");
        },
      },
    ]);
  };

  const languages = [
    { code: "es", label: t("spanish"), flag: "🇪🇸", native: "Español" },
    { code: "en", label: t("english"), flag: "🇺🇸", native: "English" },
  ];

  const nombreCompleto = usuarioActivo
    ? `${usuarioActivo.nombre} ${usuarioActivo.apellido || ""}`.trim()
    : t("doctorTitle");

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={[styles.container, { backgroundColor: colors.vetLightBg }]}
    >
      <ScrollRefresh contentContainerStyle={styles.scrollContainer}>
        <MotiView
          from={{ opacity: 0, translateY: -10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: "timing", duration: 300 }}
        >
          <Text style={[styles.headerTitle, { color: colors.vetDeepBlue }]}>
            Perfil y Preferencias
          </Text>
        </MotiView>

        {/* Tarjeta de Perfil Profesional con botón rápido de edición */}
        <GlassCard animated={true} delay={80} style={styles.profileCard}>
          <View
            style={[
              styles.profileAvatar,
              { backgroundColor: colors.vetPrimaryLight },
            ]}
          >
            <Ionicons name="person" size={32} color={colors.vetPrimaryBlue} />
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: colors.textDark }]}>
              {nombreCompleto}
            </Text>
            <Text
              style={[styles.profileRole, { color: colors.vetSecondaryBlue }]}
            >
              {usuarioActivo?.rol || t("doctorRole")} •{" "}
              {usuarioActivo?.cedula || "V-18456789"}
            </Text>
            <Text style={[styles.profileEmail, { color: colors.textMuted }]}>
              {usuarioActivo?.correo || t("doctorEmail")}
              {usuarioActivo?.genero ? ` • ${usuarioActivo.genero}` : ""}
            </Text>
          </View>
          <TouchableOpacity
            style={[
              styles.editQuickBtn,
              {
                backgroundColor: isDarkMode
                  ? "#1e293b"
                  : colors.vetPrimaryLight,
              },
            ]}
            onPress={() => setEditModalVisible(true)}
            activeOpacity={0.75}
          >
            <Ionicons
              name="create-outline"
              size={20}
              color={colors.vetPrimaryBlue}
            />
          </TouchableOpacity>
        </GlassCard>

        {/* Sección: Preferencias del Sistema */}
        <Text style={[styles.sectionTitle, { color: colors.vetDeepBlue }]}>
          {t("preferences")}
        </Text>

        <GlassCard animated={true} delay={140} style={styles.optionsCard}>
          <View style={styles.optionRow}>
            <View style={styles.optionLeft}>
              <View
                style={[
                  styles.optionIconBox,
                  {
                    backgroundColor: isDarkMode
                      ? "#1e293b"
                      : colors.vetPrimaryLight,
                  },
                ]}
              >
                <Ionicons
                  name={isDarkMode ? "moon" : "sunny"}
                  size={18}
                  color={colors.vetPrimaryBlue}
                />
              </View>
              <View>
                <Text style={[styles.optionText, { color: colors.textDark }]}>
                  {t("darkMode")}
                </Text>
                <Text
                  style={[styles.optionSubtext, { color: colors.textMuted }]}
                >
                  {isDarkMode
                    ? "Activado (Paleta oscura)"
                    : "Desactivado (Paleta clara)"}
                </Text>
              </View>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={toggleTheme}
              trackColor={{ false: "#d1d5db", true: colors.vetPrimaryBlue }}
              thumbColor={isDarkMode ? "#ffffff" : "#f4f3f4"}
            />
          </View>

          <View
            style={[styles.divider, { backgroundColor: colors.borderLight }]}
          />

          <View style={styles.languageSection}>
            <View style={styles.optionLeft}>
              <View
                style={[
                  styles.optionIconBox,
                  {
                    backgroundColor: isDarkMode
                      ? "#1e293b"
                      : colors.vetPrimaryLight,
                  },
                ]}
              >
                <Ionicons
                  name="language"
                  size={18}
                  color={colors.vetPrimaryBlue}
                />
              </View>
              <View>
                <Text style={[styles.optionText, { color: colors.textDark }]}>
                  {t("language")}
                </Text>
                <Text
                  style={[styles.optionSubtext, { color: colors.textMuted }]}
                >
                  {language === "es"
                    ? "Español seleccionado"
                    : "English selected"}
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.languageSelectorGroup,
                {
                  backgroundColor: isDarkMode
                    ? "rgba(15, 23, 42, 0.6)"
                    : "rgba(240, 244, 248, 0.8)",
                  borderColor: colors.borderLight,
                },
              ]}
            >
              {languages.map((lang) => {
                const isSelected = language === lang.code;
                return (
                  <TouchableOpacity
                    key={lang.code}
                    onPress={() => setLanguage(lang.code)}
                    activeOpacity={0.8}
                    style={styles.langBtnWrapper}
                  >
                    <MotiView
                      animate={{
                        backgroundColor: isSelected
                          ? colors.vetPrimaryBlue
                          : "transparent",
                        scale: isSelected ? 1 : 0.98,
                      }}
                      transition={{ type: "timing", duration: 200 }}
                      style={styles.langPill}
                    >
                      <Text style={styles.flagIcon}>{lang.flag}</Text>
                      <Text
                        style={[
                          styles.langBtnText,
                          {
                            color: isSelected ? "#ffffff" : colors.textMuted,
                            fontWeight: isSelected ? "700" : "600",
                          },
                        ]}
                      >
                        {lang.native}
                      </Text>
                    </MotiView>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </GlassCard>

        {/* Sección: Cuenta y Seguridad */}
        <Text style={[styles.sectionTitle, { color: colors.vetDeepBlue }]}>
          {t("security")}
        </Text>
        <GlassCard animated={true} delay={200} style={styles.optionsCard}>
          <TouchableOpacity
            style={styles.optionRow}
            onPress={() => setEditModalVisible(true)}
            activeOpacity={0.7}
          >
            <View style={styles.optionLeft}>
              <View
                style={[
                  styles.optionIconBox,
                  {
                    backgroundColor: isDarkMode
                      ? "#1e293b"
                      : colors.vetPrimaryLight,
                  },
                ]}
              >
                <Ionicons
                  name="person-circle-outline"
                  size={18}
                  color={colors.vetPrimaryBlue}
                />
              </View>
              <Text style={[styles.optionText, { color: colors.textDark }]}>
                Editar Datos de Perfil
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.textMuted}
            />
          </TouchableOpacity>

          <View
            style={[styles.divider, { backgroundColor: colors.borderLight }]}
          />

          <TouchableOpacity
            style={styles.optionRow}
            onPress={() => setClaveModalVisible(true)}
            activeOpacity={0.7}
          >
            <View style={styles.optionLeft}>
              <View
                style={[
                  styles.optionIconBox,
                  {
                    backgroundColor: isDarkMode
                      ? "#1e293b"
                      : colors.vetPrimaryLight,
                  },
                ]}
              >
                <Ionicons
                  name="key-outline"
                  size={18}
                  color={colors.vetPrimaryBlue}
                />
              </View>
              <Text style={[styles.optionText, { color: colors.textDark }]}>
                {t("changePassword")}
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        </GlassCard>

        {/* Sección: Soporte */}
        <Text style={[styles.sectionTitle, { color: colors.vetDeepBlue }]}>
          {t("support")}
        </Text>
        <GlassCard animated={true} delay={240} style={styles.optionsCard}>
          <TouchableOpacity
            style={styles.optionRow}
            onPress={() =>
              notify(
                t("helpCenter"),
                "Guía rápida de la aplicación veterinaria: Para soporte técnico comuníquese con sistemas.",
              )
            }
            activeOpacity={0.7}
          >
            <View style={styles.optionLeft}>
              <View
                style={[
                  styles.optionIconBox,
                  {
                    backgroundColor: isDarkMode
                      ? "#1e293b"
                      : colors.vetPrimaryLight,
                  },
                ]}
              >
                <Ionicons
                  name="help-circle-outline"
                  size={18}
                  color={colors.vetPrimaryBlue}
                />
              </View>
              <Text style={[styles.optionText, { color: colors.textDark }]}>
                {t("helpCenter")}
              </Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        </GlassCard>

        {/* Botón Cerrar Sesión */}
        <MotiView
          from={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ type: "timing", duration: 300, delay: 280 }}
        >
          <TouchableOpacity
            style={[
              styles.logoutBtn,
              {
                backgroundColor: isDarkMode
                  ? "rgba(239, 68, 68, 0.15)"
                  : "#fee2e2",
                borderColor: colors.vetDangerRed,
              },
            ]}
            onPress={handleLogout}
            activeOpacity={0.8}
          >
            <Ionicons
              name="log-out-outline"
              size={20}
              color={colors.vetDangerRed}
            />
            <Text style={[styles.logoutText, { color: colors.vetDangerRed }]}>
              {t("logout")}
            </Text>
          </TouchableOpacity>
        </MotiView>
      </ScrollRefresh>

      {/* Modales de Edición de Perfil y Cambio de Contraseña */}
      <EditarPerfilModal
        visible={editModalVisible}
        onClose={() => setEditModalVisible(false)}
        onSave={handleSavePerfil}
        usuarioActivo={usuarioActivo}
      />

      <CambiarClaveModal
        visible={claveModalVisible}
        onClose={() => setClaveModalVisible(false)}
        onChangePassword={handleSaveClave}
        claveActualReal={usuarioActivo?.contrasena}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 110,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 16,
    letterSpacing: -0.3,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    padding: 16,
    borderRadius: 22,
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 16, fontWeight: "800" },
  profileRole: { fontSize: 12, fontWeight: "600", marginTop: 2 },
  profileEmail: { fontSize: 12, marginTop: 3 },
  editQuickBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 8,
    marginTop: 12,
    paddingHorizontal: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  optionsCard: { borderRadius: 20, padding: 14, marginBottom: 10 },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  optionLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  optionIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  optionText: { fontSize: 14, fontWeight: "700" },
  optionSubtext: { fontSize: 11, marginTop: 2 },
  divider: { height: 1, marginVertical: 10 },
  languageSection: { paddingVertical: 6, gap: 12 },
  languageSelectorGroup: {
    flexDirection: "row",
    borderRadius: 14,
    borderWidth: 1,
    padding: 4,
    marginTop: 4,
  },
  langBtnWrapper: { flex: 1 },
  langPill: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    borderRadius: 10,
    gap: 6,
  },
  flagIcon: { fontSize: 16 },
  langBtnText: { fontSize: 13 },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1,
    marginTop: 20,
    marginBottom: 10,
    gap: 8,
  },
  logoutText: { fontSize: 14, fontWeight: "800" },
});
