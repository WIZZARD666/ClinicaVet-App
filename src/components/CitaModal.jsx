// src/components/CitaModal.jsx
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";
import { useLanguage } from "../constants/LanguageContext";
import { useTheme } from "../constants/ThemeContext";
import BaseFormModal from "./BaseFormModal";
import CustomInput from "./CustomInput";
import CustomSelect from "./CustomSelect";
import DateTimeField from "./DateTimeField";

const OPCIONES_ESTADO = [
  { label: "⏳ Pendiente", value: "Pendiente" },
  { label: "✅ Pagada / Completada", value: "Pagada" },
  { label: "❌ Cancelada / Eliminada", value: "Cancelada" },
];

export default function CitaModal({
  visible,
  onClose,
  onSave,
  initialData = null,
}) {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();

  const pacientes = useSelector((state) => state.pacientes.lista);
  const doctores = useSelector((state) => state.citas.doctores);

  const opcionesPacientes = pacientes.map((p) => ({
    label: `${p.nombre} (${p.especie} - ${p.raza})`,
    value: String(p.id),
  }));

  const opcionesDoctores = doctores.map((d) => ({
    label: d.nombre,
    value: String(d.id),
  }));

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      id_paciente: "",
      id_doctor: "",
      title: "",
      motivo_breve: "",
      fecha_hora_inicio: "",
      fecha_hora_fin: "",
      precio_usd: "",
      estado: "Pendiente",
    },
  });

  useEffect(() => {
    if (visible) {
      reset({
        id_paciente: initialData?.id_paciente
          ? String(initialData.id_paciente)
          : "",
        id_doctor: initialData?.id_doctor ? String(initialData.id_doctor) : "",
        title: initialData?.title || "",
        motivo_breve: initialData?.motivo_breve || "",
        fecha_hora_inicio: initialData?.fecha_hora_inicio || "2026-11-26 09:00",
        fecha_hora_fin: initialData?.fecha_hora_fin || "2026-11-26 09:45",
        precio_usd: initialData?.precio_usd
          ? String(initialData.precio_usd)
          : "",
        estado: initialData?.estado || "Pendiente",
      });
    }
  }, [visible, initialData, reset]);

  const onSubmit = (data) => {
    onSave({
      ...data,
      id: initialData?.id,
      estado: initialData ? data.estado : "Pendiente",
    });
    onClose();
  };

  return (
    <BaseFormModal
      visible={visible}
      title={
        initialData
          ? `${t("edit")} • ${t("appointments")}`
          : `Nueva Cita • ${t("appointments")}`
      }
      onClose={onClose}
      onSubmit={handleSubmit(onSubmit)}
      skeletonCount={6}
    >
      {/* Bloque Estado actual de la cita adaptado a modo claro/oscuro */}
      <View
        style={[
          styles.estadoBox,
          {
            borderColor: colors.vetPrimaryBlue,
            backgroundColor: isDarkMode ? "#0f172a" : "#f8fafc",
          },
        ]}
      >
        <Text style={[styles.estadoLabel, { color: colors.textDark }]}>
          Estado actual de la cita
        </Text>
        {initialData ? (
          <Controller
            control={control}
            name="estado"
            render={({ field: { onChange, value } }) => (
              <CustomSelect
                value={value}
                options={OPCIONES_ESTADO}
                onSelect={onChange}
              />
            )}
          />
        ) : (
          <View
            style={[
              styles.estadoBadgePill,
              {
                backgroundColor: isDarkMode
                  ? "rgba(14, 165, 233, 0.18)"
                  : "#e0f2fe",
              },
            ]}
          >
            <Text style={[styles.estadoText, { color: colors.vetPrimaryBlue }]}>
              ⏳ Pendiente (Se actualiza automáticamente al registrar el pago)
            </Text>
          </View>
        )}
      </View>

      <Controller
        control={control}
        name="id_paciente"
        rules={{
          required: "Seleccione un paciente.",
          pattern: { value: /^[0-9]+$/, message: "Seleccione un paciente." },
        }}
        render={({ field: { onChange, value } }) => (
          <CustomSelect
            label="Paciente (Mascota)"
            value={value}
            options={opcionesPacientes}
            onSelect={onChange}
            placeholder="Seleccione un paciente..."
            error={errors.id_paciente?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="id_doctor"
        rules={{
          required: "Seleccione un doctor.",
          pattern: { value: /^[0-9]+$/, message: "Seleccione un doctor." },
        }}
        render={({ field: { onChange, value } }) => (
          <CustomSelect
            label="Doctor Veterinario"
            value={value}
            options={opcionesDoctores}
            onSelect={onChange}
            placeholder="Seleccione un doctor..."
            error={errors.id_doctor?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="title"
        rules={{
          required: "Máx 32 caracteres. Letras, números y signos básicos.",
          maxLength: {
            value: 32,
            message: "Máx 32 caracteres. Letras, números y signos básicos.",
          },
          pattern: {
            value: /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\-\_\.\, ]{1,32}$/,
            message: "Máx 32 caracteres. Letras, números y signos básicos.",
          },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Título de la Cita"
            value={value}
            onChangeText={(txt) => onChange(txt.slice(0, 32))}
            onBlur={onBlur}
            placeholder="Ej: Consulta General"
            error={errors.title?.message}
            icon="medkit-outline"
          />
        )}
      />

      <Controller
        control={control}
        name="motivo_breve"
        rules={{
          required: "Máximo 100 caracteres.",
          maxLength: { value: 100, message: "Máximo 100 caracteres." },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Motivo de la Cita"
            value={value}
            onChangeText={(txt) => onChange(txt.slice(0, 100))}
            onBlur={onBlur}
            placeholder="Descripción breve del motivo..."
            error={errors.motivo_breve?.message}
            icon="document-text-outline"
            multiline
            numberOfLines={2}
          />
        )}
      />

      <Controller
        control={control}
        name="fecha_hora_inicio"
        rules={{ required: "Fecha de inicio requerida." }}
        render={({ field: { onChange, value } }) => (
          <DateTimeField
            label="Fecha y Hora Inicio"
            value={value}
            onChange={onChange}
            mode="datetime"
            placeholder="Seleccione fecha y hora de inicio..."
            error={errors.fecha_hora_inicio?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="fecha_hora_fin"
        rules={{ required: "Fecha de fin requerida." }}
        render={({ field: { onChange, value } }) => (
          <DateTimeField
            label="Fecha y Hora Fin"
            value={value}
            onChange={onChange}
            mode="datetime"
            placeholder="Seleccione fecha y hora de fin..."
            error={errors.fecha_hora_fin?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="precio_usd"
        rules={{
          required: "Ingrese un monto válido (ej: 20 o 20.50).",
          pattern: {
            value: /^\d+(\.\d{1,2})?$/,
            message: "Ingrese un monto válido (ej: 20 o 20.50).",
          },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Precio de la Cita (USD $)"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="20.00"
            keyboardType="decimal-pad"
            error={errors.precio_usd?.message}
            icon="cash-outline"
          />
        )}
      />
    </BaseFormModal>
  );
}

const styles = StyleSheet.create({
  estadoBox: {
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  estadoLabel: {
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 6,
  },
  estadoBadgePill: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  estadoText: {
    fontSize: 13,
    fontWeight: "700",
  },
});
