// src/components/HistoriaModal.jsx
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useLanguage } from "../constants/LanguageContext";
import BaseFormModal from "./BaseFormModal";
import CustomInput from "./CustomInput";
import CustomSelect from "./CustomSelect";

export default function HistoriaModal({
  visible,
  onClose,
  onSave,
  initialData = null,
}) {
  const { t } = useLanguage();
  const pacientes = useSelector((state) => state.pacientes.lista);
  const clientes = useSelector((state) => state.clientes.lista);

  const opcionesPacientes = pacientes.map((p) => {
    const dueno = clientes.find((c) => String(c.id) === String(p.id_cliente));
    return {
      label: `${p.nombre} (${p.especie} - ${p.raza})${dueno ? ` • Dueño: ${dueno.nombre}` : ""}`,
      value: String(p.id),
    };
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      id_paciente: "",
      alergias_conocidas: "",
      enfermedades_previas: "",
      cirugias_previas: "",
      dieta_habitual: "",
    },
  });

  useEffect(() => {
    if (visible) {
      reset({
        id_paciente: initialData?.id_paciente
          ? String(initialData.id_paciente)
          : "",
        alergias_conocidas: initialData?.alergias_conocidas || "",
        enfermedades_previas: initialData?.enfermedades_previas || "",
        cirugias_previas: initialData?.cirugias_previas || "",
        dieta_habitual: initialData?.dieta_habitual || "",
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
          ? `${t("edit")} • Historia Clínica`
          : "Nueva Historia Clínica"
      }
      onClose={onClose}
      onSubmit={handleSubmit(onSubmit)}
      skeletonCount={5}
    >
      <Controller
        control={control}
        name="id_paciente"
        rules={{
          required: "Debe seleccionar un paciente.",
          pattern: {
            value: /^[0-9]+$/,
            message: "Debe seleccionar un paciente.",
          },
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
        name="alergias_conocidas"
        rules={{
          maxLength: { value: 255, message: "Máximo 255 caracteres." },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Alergias Conocidas"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Ej: Ninguna o detalle alergias (Máx. 255 caracteres)"
            error={errors.alergias_conocidas?.message}
            icon="alert-circle-outline"
            multiline
            numberOfLines={2}
          />
        )}
      />

      <Controller
        control={control}
        name="enfermedades_previas"
        rules={{
          maxLength: { value: 255, message: "Máximo 255 caracteres." },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Enfermedades Previas"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Antecedentes patológicos (Máx. 255 caracteres)"
            error={errors.enfermedades_previas?.message}
            icon="fitness-outline"
            multiline
            numberOfLines={2}
          />
        )}
      />

      <Controller
        control={control}
        name="cirugias_previas"
        rules={{
          maxLength: { value: 255, message: "Máximo 255 caracteres." },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Cirugías Previas"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Intervenciones quirúrgicas previas (Máx. 255 caracteres)"
            error={errors.cirugias_previas?.message}
            icon="medkit-outline"
            multiline
            numberOfLines={2}
          />
        )}
      />

      <Controller
        control={control}
        name="dieta_habitual"
        rules={{
          maxLength: { value: 255, message: "Máximo 255 caracteres." },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Dieta Habitual"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            placeholder="Tipo de alimentación y frecuencia (Máx. 255 caracteres)"
            error={errors.dieta_habitual?.message}
            icon="nutrition-outline"
            multiline
            numberOfLines={2}
          />
        )}
      />
    </BaseFormModal>
  );
}
