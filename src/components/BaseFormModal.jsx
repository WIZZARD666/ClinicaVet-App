// src/components/BaseFormModal.jsx
import { Ionicons } from "@expo/vector-icons";
import { MotiView } from "moti";
import { Skeleton } from "moti/skeleton";
import { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useLanguage } from "../constants/LanguageContext";
import { useTheme } from "../constants/ThemeContext";
import CustomButton from "./CustomButton";
import GlassCard from "./GlassCard";

export default function BaseFormModal({
  visible = false,
  title = "Formulario",
  onClose,
  onSubmit,
  submitLabel,
  skeletonCount = 4,
  children,
}) {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();
  const colorMode = isDarkMode ? "dark" : "light";

  const [loadingSkeleton, setLoadingSkeleton] = useState(true);
  const prevVisibleRef = useRef(visible);

  useEffect(() => {
    let timer;
    if (visible && !prevVisibleRef.current) {
      timer = setTimeout(() => setLoadingSkeleton(false), 300);
    } else if (!visible && prevVisibleRef.current) {
      setLoadingSkeleton(true);
    }
    prevVisibleRef.current = visible;
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [visible]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboardContainer}
      >
        <View style={styles.modalOverlay}>
          {/* Fondo tocable detrás para cerrar sin bloquear el scroll */}
          <Pressable style={StyleSheet.absoluteFillObject} onPress={onClose} />

          <View style={styles.modalContentWrapper}>
            <GlassCard solid={true} style={styles.modalCard}>
              {/* Header fijo arriba */}
              <View
                style={[
                  styles.modalHeader,
                  { borderBottomColor: colors.borderLight },
                ]}
              >
                <Text
                  style={[styles.modalTitle, { color: colors.vetDeepBlue }]}
                >
                  {title}
                </Text>
                <TouchableOpacity
                  onPress={onClose}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  style={styles.closeBtn}
                >
                  <Ionicons
                    name="close-circle"
                    size={24}
                    color={colors.textMuted}
                  />
                </TouchableOpacity>
              </View>

              {/* Zona con Scroll libre */}
              <ScrollView
                style={styles.scrollArea}
                showsVerticalScrollIndicator={true}
                contentContainerStyle={styles.scrollForm}
                keyboardShouldPersistTaps="handled"
                nestedScrollEnabled={true}
              >
                {loadingSkeleton ? (
                  <View style={styles.skeletonContainer}>
                    <Skeleton.Group show={true}>
                      {Array.from({ length: skeletonCount }).map((_, i) => (
                        <View key={i} style={styles.skeletonInputGroup}>
                          <Skeleton
                            colorMode={colorMode}
                            width="100%"
                            height={46}
                            radius={10}
                          />
                        </View>
                      ))}
                    </Skeleton.Group>
                  </View>
                ) : (
                  <MotiView
                    from={{ opacity: 0, translateY: 6 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: "timing", duration: 180 }}
                  >
                    {children}
                  </MotiView>
                )}
              </ScrollView>

              {/* Footer fijo abajo (siempre visible) */}
              <View
                style={[
                  styles.modalActions,
                  { borderTopColor: colors.borderLight },
                ]}
              >
                <CustomButton
                  title={t("cancel")}
                  variant="outline"
                  onPress={onClose}
                  style={styles.actionBtn}
                />
                <CustomButton
                  title={submitLabel || t("save")}
                  variant="primary"
                  icon="checkmark-circle-outline"
                  onPress={onSubmit}
                  style={styles.actionBtn}
                />
              </View>
            </GlassCard>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: { flex: 1 },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  modalContentWrapper: {
    width: "100%",
    maxWidth: 460,
    maxHeight: "88%",
    flexShrink: 1,
  },
  modalCard: {
    borderRadius: 20,
    padding: 0,
    overflow: "hidden",
    maxHeight: "100%",
    flexShrink: 1,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  modalTitle: { fontSize: 16, fontWeight: "800", flex: 1 },
  closeBtn: { padding: 2 },
  scrollArea: {
    flexGrow: 0,
    flexShrink: 1,
  },
  scrollForm: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  skeletonContainer: { gap: 10, paddingVertical: 4 },
  skeletonInputGroup: { marginBottom: 4 },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  actionBtn: { minWidth: 100 },
});
