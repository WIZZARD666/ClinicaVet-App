// src/components/RegisterModal.jsx
import { Ionicons } from "@expo/vector-icons";
import { MotiView } from "moti";
import { Skeleton } from "moti/skeleton";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useLanguage } from "../constants/LanguageContext";
import { useTheme } from "../constants/ThemeContext";
import CustomButton from "./CustomButton";
import CustomInput from "./CustomInput";
import GlassCard from "./GlassCard";

export default function RegisterModal({
  visible = false,
  onClose,
  onSave,
  moduleContext = "Registro",
  initialData = null,
}) {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();
  const colorMode = isDarkMode ? "dark" : "light";

  const [loadingSkeleton, setLoadingSkeleton] = useState(true);
  const prevVisibleRef = useRef(visible);

  // React Hook Form: configuración de valores iniciales y control
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nombre: "",
      apellido: "",
      telefono: "",
      correo: "",
      direccion: "",
    },
  });

  useEffect(() => {
    let timer;
    if (visible && !prevVisibleRef.current) {
      if (initialData) {
        reset({
          nombre: initialData.nombre || "",
          apellido: initialData.apellido || "",
          telefono: initialData.telefono || "",
          correo: initialData.correo || "",
          direccion: initialData.direccion || "",
        });
      } else {
        reset({
          nombre: "",
          apellido: "",
          telefono: "",
          correo: "",
          direccion: "",
        });
      }

      timer = setTimeout(() => {
        setLoadingSkeleton(false);
      }, 500);
    } else if (!visible && prevVisibleRef.current) {
      setLoadingSkeleton(true);
    }

    prevVisibleRef.current = visible;

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [visible, initialData, reset]);

  const handleClose = () => {
    reset();
    if (onClose) onClose();
  };

  // Solo se ejecuta si React Hook Form valida todas las reglas
  const onSubmit = (data) => {
    if (onSave) {
      onSave({
        ...data,
        id: initialData?.id || Date.now().toString(),
      });
    }
    handleClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboardContainer}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={handleClose}
        >
          <TouchableWithoutFeedback>
            <View style={styles.modalContentWrapper}>
              <GlassCard style={styles.modalCard}>
                {/* Header */}
                <View
                  style={[
                    styles.modalHeader,
                    { borderBottomColor: colors.borderLight },
                  ]}
                >
                  <View style={styles.headerTitleBox}>
                    <Text
                      style={[styles.modalTitle, { color: colors.vetDeepBlue }]}
                    >
                      {initialData
                        ? `${t("edit")} • ${moduleContext}`
                        : `${t("newRegister")} • ${moduleContext}`}
                    </Text>
                  </View>

                  <TouchableOpacity
                    onPress={handleClose}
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

                {/* Formulario con Scroll */}
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.scrollForm}
                  keyboardShouldPersistTaps="handled"
                >
                  {loadingSkeleton ? (
                    <View style={styles.skeletonContainer}>
                      <Skeleton.Group show={true}>
                        {[1, 2, 3, 4, 5].map((i) => (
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
                      from={{ opacity: 0, translateY: 8 }}
                      animate={{ opacity: 1, translateY: 0 }}
                      transition={{ type: "timing", duration: 200 }}
                      style={styles.inputsContainer}
                    >
                      <Controller
                        control={control}
                        name="nombre"
                        rules={{
                          required: "Este campo es obligatorio",
                          minLength: {
                            value: 2,
                            message: "Mínimo 2 caracteres",
                          },
                          pattern: {
                            value: /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/,
                            message:
                              "Solo se permiten letras (sin números ni símbolos)",
                          },
                        }}
                        render={({ field: { onChange, onBlur, value } }) => (
                          <CustomInput
                            label={t("firstName")}
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            placeholder={t("placeholderFirstName")}
                            error={errors.nombre?.message}
                            icon="person-outline"
                          />
                        )}
                      />

                      <Controller
                        control={control}
                        name="apellido"
                        rules={{
                          required: "Este campo es obligatorio",
                          minLength: {
                            value: 2,
                            message: "Mínimo 2 caracteres",
                          },
                          pattern: {
                            value: /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/,
                            message:
                              "Solo se permiten letras (sin números ni símbolos)",
                          },
                        }}
                        render={({ field: { onChange, onBlur, value } }) => (
                          <CustomInput
                            label={t("lastName")}
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            placeholder={t("placeholderLastName")}
                            error={errors.apellido?.message}
                            icon="person-circle-outline"
                          />
                        )}
                      />

                      <Controller
                        control={control}
                        name="telefono"
                        rules={{
                          required: "El teléfono es obligatorio",
                          pattern: {
                            value: /^[0-9+\-\s]{11}$/,
                            message:
                              "Ingrese un teléfono válido (solo números, 12 dígitos)",
                          },
                        }}
                        render={({ field: { onChange, onBlur, value } }) => (
                          <CustomInput
                            label={t("phone")}
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            placeholder={t("placeholderPhone")}
                            error={errors.telefono?.message}
                            icon="call-outline"
                            keyboardType="phone-pad"
                          />
                        )}
                      />

                      <Controller
                        control={control}
                        name="correo"
                        rules={{
                          required: "El correo electrónico es obligatorio",
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Ingrese un formato de correo válido",
                          },
                        }}
                        render={({ field: { onChange, onBlur, value } }) => (
                          <CustomInput
                            label={t("email")}
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            placeholder={t("placeholderEmail")}
                            error={errors.correo?.message}
                            icon="mail-outline"
                            keyboardType="email-address"
                          />
                        )}
                      />

                      <Controller
                        control={control}
                        name="direccion"
                        rules={{
                          required: "Este campo es obligatorio",
                        }}
                        render={({ field: { onChange, onBlur, value } }) => (
                          <CustomInput
                            label={t("address")}
                            value={value}
                            onChangeText={onChange}
                            onBlur={onBlur}
                            placeholder={t("placeholderAddress")}
                            error={errors.direccion?.message}
                            icon="location-outline"
                            multiline={true}
                            numberOfLines={2}
                          />
                        )}
                      />
                    </MotiView>
                  )}
                </ScrollView>

                {/* Botones de Acción inferiores */}
                <View
                  style={[
                    styles.modalActions,
                    { borderTopColor: colors.borderLight },
                  ]}
                >
                  <CustomButton
                    title={t("cancel")}
                    variant="outline"
                    onPress={handleClose}
                    style={styles.actionBtn}
                  />
                  <CustomButton
                    title={t("save")}
                    variant="primary"
                    icon="checkmark-circle-outline"
                    onPress={handleSubmit(onSubmit)}
                    style={styles.actionBtn}
                  />
                </View>
              </GlassCard>
            </View>
          </TouchableWithoutFeedback>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },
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
    maxHeight: "82%",
  },
  modalCard: {
    borderRadius: 20,
    padding: 0,
    overflow: "hidden",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  headerTitleBox: {
    flex: 1,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: "800",
  },
  closeBtn: {
    padding: 2,
  },
  scrollForm: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  skeletonContainer: {
    gap: 12,
    paddingVertical: 4,
  },
  skeletonInputGroup: {
    marginBottom: 6,
  },
  inputsContainer: {
    gap: 2,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  actionBtn: {
    minWidth: 100,
  },
});
