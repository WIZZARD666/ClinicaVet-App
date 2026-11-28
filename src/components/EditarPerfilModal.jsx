// src/components/EditarPerfilModal.jsx
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import BaseFormModal from "./BaseFormModal";
import CustomInput from "./CustomInput";
import CustomSelect from "./CustomSelect";

const OPCIONES_GENERO = [
  { label: "Masculino", value: "Masculino" },
  { label: "Femenino", value: "Femenino" },
  { label: "Otro", value: "Otro" },
];

export default function EditarPerfilModal({
  visible,
  onClose,
  onSave,
  usuarioActivo,
}) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nombre: "",
      apellido: "",
      correo: "",
      genero: "Femenino",
    },
  });

  useEffect(() => {
    if (visible && usuarioActivo) {
      reset({
        nombre: usuarioActivo.nombre || "",
        apellido: usuarioActivo.apellido || "",
        correo: usuarioActivo.correo || "",
        genero: usuarioActivo.genero || "Femenino",
      });
    }
  }, [visible, usuarioActivo, reset]);

  const onSubmit = (data) => {
    onSave(data);
    onClose();
  };

  return (
    <BaseFormModal
      visible={visible}
      title="Editar Datos de Perfil"
      submitLabel="Guardar Cambios"
      onClose={onClose}
      onSubmit={handleSubmit(onSubmit)}
      skeletonCount={4}
    >
      <Controller
        control={control}
        name="nombre"
        rules={{
          required:
            "Nombre inválido. Solo se permiten letras y espacios (Mínimo 2, Máximo 50).",
          pattern: {
            value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,50}$/,
            message:
              "Nombre inválido. Solo se permiten letras y espacios (Mínimo 2, Máximo 50).",
          },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Nombre"
            value={value}
            onChangeText={(txt) => onChange(txt.slice(0, 50))}
            onBlur={onBlur}
            placeholder="Ej: Ana María"
            error={errors.nombre?.message}
            icon="person-outline"
          />
        )}
      />

      <Controller
        control={control}
        name="apellido"
        rules={{
          required:
            "Apellido inválido. Solo se permiten letras y espacios (Mínimo 2, Máximo 50).",
          pattern: {
            value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{2,50}$/,
            message:
              "Apellido inválido. Solo se permiten letras y espacios (Mínimo 2, Máximo 50).",
          },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Apellido"
            value={value}
            onChangeText={(txt) => onChange(txt.slice(0, 50))}
            onBlur={onBlur}
            placeholder="Ej: Camacaro"
            error={errors.apellido?.message}
            icon="person-outline"
          />
        )}
      />

      <Controller
        control={control}
        name="correo"
        rules={{
          required: "Correo electrónico no válido (Max 32).",
          maxLength: {
            value: 32,
            message: "Correo electrónico no válido (Max 32).",
          },
          pattern: {
            value: /^[\w\.-]+@[\w\.-]+\.\w+$/,
            message: "Correo electrónico no válido (Max 32).",
          },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Correo Electrónico"
            value={value}
            onChangeText={(txt) => onChange(txt.slice(0, 32))}
            onBlur={onBlur}
            placeholder="doctora@veterinaria.com"
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.correo?.message}
            icon="mail-outline"
          />
        )}
      />

      <Controller
        control={control}
        name="genero"
        rules={{
          required: "Seleccione un género válido.",
          pattern: {
            value: /^(Masculino|Femenino|Otro)$/,
            message: "Seleccione un género válido.",
          },
        }}
        render={({ field: { onChange, value } }) => (
          <CustomSelect
            label="Género"
            value={value}
            options={OPCIONES_GENERO}
            onSelect={onChange}
            placeholder="Seleccione su género..."
            error={errors.genero?.message}
          />
        )}
      />
    </BaseFormModal>
  );
}
