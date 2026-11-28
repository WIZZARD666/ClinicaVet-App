// src/components/PacienteModal.jsx
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useLanguage } from "../constants/LanguageContext";
import BaseFormModal from "./BaseFormModal";
import CustomInput from "./CustomInput";
import CustomSelect from "./CustomSelect";
import DateTimeField from "./DateTimeField";

const OPCIONES_SEXO = [
  { label: "Macho (M)", value: "M" },
  { label: "Hembra (F)", value: "F" },
];

const OPCIONES_ESTERILIZADO = [
  { label: "No", value: "0" },
  { label: "Sí", value: "1" },
];

export default function PacienteModal({
  visible,
  onClose,
  onSave,
  initialData = null,
}) {
  const { t } = useLanguage();
  // Leemos la lista de clientes desde Redux para el selector de dueño
  const clientes = useSelector((state) => state.clientes.lista);
  const opcionesClientes = clientes.map((c) => ({
    label: `${c.nombre} ${c.apellido} (${c.telefono})`,
    value: String(c.id),
  }));

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nombre: "",
      especie: "",
      raza: "",
      fecha_nacimiento: "",
      sexo: "",
      color: "",
      esterilizado: "0",
      id_cliente: "",
    },
  });

  useEffect(() => {
    if (visible) {
      reset({
        nombre: initialData?.nombre || "",
        especie: initialData?.especie || "",
        raza: initialData?.raza || "",
        fecha_nacimiento: initialData?.fecha_nacimiento || "",
        sexo: initialData?.sexo || "",
        color: initialData?.color || "",
        esterilizado:
          initialData?.esterilizado !== undefined
            ? String(initialData.esterilizado)
            : "0",
        id_cliente: initialData?.id_cliente
          ? String(initialData.id_cliente)
          : "",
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
          ? `${t("edit")} • ${t("patients")}`
          : `Nuevo Paciente • ${t("patients")}`
      }
      onClose={onClose}
      onSubmit={handleSubmit(onSubmit)}
      skeletonCount={6}
    >
      <Controller
        control={control}
        name="id_cliente"
        rules={{
          required: "Debe seleccionar un dueño de la lista.",
          pattern: {
            value: /^[0-9]+$/,
            message: "Debe seleccionar un dueño de la lista.",
          },
        }}
        render={({ field: { onChange, value } }) => (
          <CustomSelect
            label="Dueño / Propietario"
            value={value}
            options={opcionesClientes}
            onSelect={onChange}
            placeholder="Seleccione un dueño..."
            error={errors.id_cliente?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="nombre"
        rules={{
          required: "Solo letras (Max 32).",
          maxLength: { value: 32, message: "Solo letras (Max 32)." },
          pattern: {
            value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
            message: "Solo letras (Max 32).",
          },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Nombre de la Mascota"
            value={value}
            onChangeText={(txt) => onChange(txt.slice(0, 32))}
            onBlur={onBlur}
            placeholder="Ej: Firulais"
            error={errors.nombre?.message}
            icon="paw-outline"
          />
        )}
      />

      <Controller
        control={control}
        name="especie"
        rules={{
          required: "Solo letras (Max 20).",
          maxLength: { value: 20, message: "Solo letras (Max 20)." },
          pattern: {
            value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
            message: "Solo letras (Max 20).",
          },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Especie"
            value={value}
            onChangeText={(txt) => onChange(txt.slice(0, 20))}
            onBlur={onBlur}
            placeholder="Ej: Canino o Felino"
            error={errors.especie?.message}
            icon="apps-outline"
          />
        )}
      />

      <Controller
        control={control}
        name="raza"
        rules={{
          required: "Indique la raza (Max 32).",
          maxLength: { value: 32, message: "Indique la raza (Max 32)." },
          pattern: {
            value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
            message: "Indique la raza (Max 32).",
          },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Raza"
            value={value}
            onChangeText={(txt) => onChange(txt.slice(0, 32))}
            onBlur={onBlur}
            placeholder="Ej: Golden Retriever"
            error={errors.raza?.message}
            icon="ribbon-outline"
          />
        )}
      />

      <Controller
        control={control}
        name="fecha_nacimiento"
        rules={{
          required: "Seleccione una fecha válida.",
          pattern: {
            value: /^\d{4}-\d{2}-\d{2}$/,
            message: "Formato requerido: AAAA-MM-DD",
          },
        }}
        render={({ field: { onChange, value } }) => (
          <DateTimeField
            label="Fecha de Nacimiento"
            value={value}
            onChange={onChange}
            mode="date"
            placeholder="Toque para seleccionar fecha..."
            error={errors.fecha_nacimiento?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="sexo"
        rules={{
          required: "Seleccione el sexo.",
          pattern: { value: /^(M|F)$/, message: "Seleccione el sexo." },
        }}
        render={({ field: { onChange, value } }) => (
          <CustomSelect
            label="Sexo"
            value={value}
            options={OPCIONES_SEXO}
            onSelect={onChange}
            placeholder="Seleccione Macho o Hembra"
            error={errors.sexo?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="color"
        rules={{
          required: "Indique el color (Max 30).",
          maxLength: { value: 30, message: "Indique el color (Max 30)." },
          pattern: {
            value: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
            message: "Indique el color (Max 30).",
          },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Color"
            value={value}
            onChangeText={(txt) => onChange(txt.slice(0, 30))}
            onBlur={onBlur}
            placeholder="Ej: Dorado"
            error={errors.color?.message}
            icon="color-palette-outline"
          />
        )}
      />

      <Controller
        control={control}
        name="esterilizado"
        rules={{
          required: "Seleccione una opción válida.",
          pattern: {
            value: /^[01]$/,
            message: "Seleccione una opción válida.",
          },
        }}
        render={({ field: { onChange, value } }) => (
          <CustomSelect
            label="¿Está Esterilizado?"
            value={value}
            options={OPCIONES_ESTERILIZADO}
            onSelect={onChange}
            error={errors.esterilizado?.message}
          />
        )}
      />
    </BaseFormModal>
  );
}
