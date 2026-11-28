// src/components/RegistroUsuarioModal.jsx
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";
import { useTheme } from "../constants/ThemeContext";
import BaseFormModal from "./BaseFormModal";
import CustomInput from "./CustomInput";
import CustomSelect from "./CustomSelect";
import InputTexto from "./InputTexto";

const TIPOS_DOCUMENTO = [
  { label: "V-", value: "V" },
  { label: "E-", value: "E" },
  { label: "P-", value: "P" },
];

const OPCIONES_GENERO = [
  { label: "Masculino", value: "Masculino" },
  { label: "Femenino", value: "Femenino" },
  { label: "Otro", value: "Otro" },
];

export default function RegistroUsuarioModal({ visible, onClose, onRegister }) {
  const { colors, isDarkMode } = useTheme();
  const usuarios = useSelector((state) => state.auth.usuarios);
  const [errorDup, setErrorDup] = useState("");

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      tipo_documento: "V",
      usuario_num: "",
      nombre: "",
      apellido: "",
      correo: "",
      genero: "",
      clave: "",
    },
  });

  useEffect(() => {
    if (visible) {
      setErrorDup("");
      reset({
        tipo_documento: "V",
        usuario_num: "",
        nombre: "",
        apellido: "",
        correo: "",
        genero: "",
        clave: "",
      });
    }
  }, [visible, reset]);

  const onSubmit = (data) => {
    setErrorDup("");
    const cedulaExiste = usuarios.some(
      (u) =>
        u.tipo_documento === data.tipo_documento &&
        String(u.documento_usuario) === String(data.usuario_num).trim(),
    );
    if (cedulaExiste) {
      setErrorDup("Ya existe una cuenta registrada con esta cédula.");
      return;
    }

    const correoExiste = usuarios.some(
      (u) => u.correo.toLowerCase() === data.correo.trim().toLowerCase(),
    );
    if (correoExiste) {
      setErrorDup("Este correo electrónico ya está en uso.");
      return;
    }

    onRegister(data);
    onClose();
  };

  return (
    <BaseFormModal
      visible={visible}
      title="Crear Cuenta Nueva"
      submitLabel="Crear Cuenta"
      onClose={onClose}
      onSubmit={handleSubmit(onSubmit)}
      skeletonCount={6}
    >
      {/* Badge informativo del rol por defecto */}
      <View
        style={[
          styles.roleBanner,
          {
            backgroundColor: isDarkMode
              ? "rgba(14, 165, 233, 0.16)"
              : "#e0f2fe",
            borderColor: colors.vetPrimaryBlue,
          },
        ]}
      >
        <Text style={[styles.roleText, { color: colors.vetPrimaryBlue }]}>
          🛡️ Rol asignado por defecto: Administrador (id_rol: 1)
        </Text>
      </View>

      {errorDup ? (
        <View style={styles.dupBox}>
          <Text style={styles.dupText}>{errorDup}</Text>
        </View>
      ) : null}

      {/* Cédula / Usuario (usuario_num) */}
      <Text style={[styles.fieldLabel, { color: colors.textDark }]}>
        Cédula de Identidad (Usuario)
      </Text>
      <View style={styles.docRow}>
        <View style={styles.docTypeCol}>
          <Controller
            control={control}
            name="tipo_documento"
            render={({ field: { onChange, value } }) => (
              <CustomSelect
                value={value}
                options={TIPOS_DOCUMENTO}
                onSelect={onChange}
              />
            )}
          />
        </View>
        <View style={styles.docNumCol}>
          <Controller
            control={control}
            name="usuario_num"
            rules={{
              required: "Debe tener entre 7 y 9 números.",
              pattern: {
                value: /^\d{7,9}$/,
                message: "Debe tener entre 7 y 9 números.",
              },
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomInput
                value={value}
                onChangeText={(txt) =>
                  onChange(txt.replace(/[^0-9]/g, "").slice(0, 9))
                }
                onBlur={onBlur}
                placeholder="Ej: 28456123"
                keyboardType="numeric"
                error={errors.usuario_num?.message}
                icon="card-outline"
              />
            )}
          />
        </View>
      </View>

      {/* Nombre */}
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
            placeholder="Ej: María José"
            error={errors.nombre?.message}
            icon="person-outline"
          />
        )}
      />

      {/* Apellido */}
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
            placeholder="Ej: González"
            error={errors.apellido?.message}
            icon="person-outline"
          />
        )}
      />

      {/* Correo */}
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
            placeholder="correo@ejemplo.com"
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.correo?.message}
            icon="mail-outline"
          />
        )}
      />

      {/* Género */}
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

      {/* Contraseña con botón de ojo */}
      <Controller
        control={control}
        name="clave"
        rules={{
          required:
            "Debe iniciar con Mayúscula, mínimo 4 letras, 2 números y 1 carácter especial.",
          pattern: {
            value: /^[A-Z][a-zA-Z]{3,}\d{2,}[.*#@$!%&?_+\-]+$/,
            message:
              "Debe iniciar con Mayúscula, mínimo 4 letras, 2 números y 1 carácter especial.",
          },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <InputTexto
            label="Contraseña"
            value={value}
            onChangeText={(txt) => onChange(txt.slice(0, 24))}
            onBlur={onBlur}
            placeholder="Ej: Clave12*"
            secureTextEntry={true}
            error={errors.clave?.message}
          />
        )}
      />
    </BaseFormModal>
  );
}

const styles = StyleSheet.create({
  roleBanner: {
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 14,
  },
  roleText: { fontSize: 12, fontWeight: "700", textAlign: "center" },
  dupBox: {
    backgroundColor: "#fee2e2",
    borderColor: "#ef4444",
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
  dupText: {
    color: "#b91c1c",
    fontSize: 12,
    fontWeight: "700",
    textAlign: "center",
  },
  fieldLabel: { fontSize: 14, fontWeight: "600", marginBottom: 6 },
  docRow: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
  docTypeCol: { width: 88 },
  docNumCol: { flex: 1 },
});
