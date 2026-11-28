// src/components/ClienteModal.jsx
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { useLanguage } from "../constants/LanguageContext";
import BaseFormModal from "./BaseFormModal";
import CustomInput from "./CustomInput";

export default function ClienteModal({
  visible,
  onClose,
  onSave,
  initialData = null,
}) {
  const { t } = useLanguage();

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
    if (visible) {
      reset({
        nombre: initialData?.nombre || "",
        apellido: initialData?.apellido || "",
        telefono: initialData?.telefono || "",
        correo: initialData?.correo || "",
        direccion: initialData?.direccion || "",
      });
    }
  }, [visible, initialData, reset]);

  const onSubmit = (data) => {
    onSave({ ...data, id: initialData?.id });
    onClose();
  };

  return (
    <BaseFormModal
      visible={visible}
      title={
        initialData
          ? `${t("edit")} • ${t("clients")}`
          : `${t("newRegister")} • ${t("clients")}`
      }
      onClose={onClose}
      onSubmit={handleSubmit(onSubmit)}
      skeletonCount={5}
    >
      <Controller
        control={control}
        name="nombre"
        rules={{
          required: "El nombre es obligatorio.",
          maxLength: { value: 32, message: "Máximo 32 caracteres." },
          pattern: {
            value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
            message: "Solo letras (Max 32).",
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
          required: "El apellido es obligatorio.",
          maxLength: { value: 32, message: "Máximo 32 caracteres." },
          pattern: {
            value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
            message: "Solo letras (Max 32).",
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
          required: "El teléfono es obligatorio.",
          pattern: {
            value: /^[0-9+\-\s]{7,15}$/,
            message: "Teléfono inválido (ej: 0414-5551234).",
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
          required: "El correo es obligatorio.",
          pattern: {
            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: "Formato de correo inválido.",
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
        rules={{ required: "La dirección es obligatoria." }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label={t("address")}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder={t("placeholderAddress")}
            error={errors.direccion?.message}
            icon="location-outline"
            multiline
            numberOfLines={2}
          />
        )}
      />
    </BaseFormModal>
  );
}
