// src/app/index.jsx
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import { useLanguage } from "../constants/LanguageContext";
import { useTheme } from "../constants/ThemeContext";
import {
  iniciarSesion,
  limpiarErrorLogin,
  recuperarClave,
  registrarUsuario,
} from "../store/authSlice";

import BotonPrincipal from "../components/BotonPrincipal";
import CustomSelect from "../components/CustomSelect";
import GlassCard from "../components/GlassCard";
import HeaderLogo from "../components/HeaderLogo";
import InputTexto from "../components/InputTexto";
import LinkTexto from "../components/LinkTexto";
import OlvidoClaveModal from "../components/OlvidoClaveModal";
import RegistroUsuarioModal from "../components/RegistroUsuarioModal";

const TIPOS_DOCUMENTO = [
  { label: "V-", value: "V" },
  { label: "E-", value: "E" },
  { label: "P-", value: "P" },
];

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const { t } = useLanguage();

  const { usuarioActivo, errorLogin } = useSelector((state) => state.auth);
  const [registroVisible, setRegistroVisible] = useState(false);
  const [olvidoVisible, setOlvidoVisible] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      tipo_documento: "V",
      documento_usuario: "",
      contrasena: "",
    },
  });

  useEffect(() => {
    if (usuarioActivo) {
      router.replace("/tabs/dashboard");
    }
  }, [usuarioActivo, router]);

  const onSubmit = (data) => {
    dispatch(
      iniciarSesion({
        tipo_documento: data.tipo_documento,
        documento_usuario: data.documento_usuario,
        contrasena: data.contrasena,
      }),
    );
  };

  const notify = (titulo, mensaje) => {
    if (Platform.OS === "web") {
      window.alert(`${titulo}: ${mensaje}`);
    } else {
      Alert.alert(titulo, mensaje);
    }
  };

  const handleRegisterSuccess = (nuevoData) => {
    dispatch(registrarUsuario(nuevoData));
    setValue("tipo_documento", nuevoData.tipo_documento);
    setValue("documento_usuario", nuevoData.usuario_num);
    setValue("contrasena", "");
    notify(
      "Cuenta Creada",
      `Usuario ${nuevoData.tipo_documento}-${nuevoData.usuario_num} registrado como Administrador. Ya puedes iniciar sesión.`,
    );
  };

  const handleRecoverSuccess = ({ correo, nuevaClave }) => {
    dispatch(recuperarClave({ correo, nuevaClave }));
    notify(
      "Contraseña Actualizada",
      "Tu contraseña se actualizó correctamente. Inicia sesión con tu nueva clave.",
    );
  };

  return (
    <SafeAreaView
      edges={["top", "bottom", "left", "right"]}
      style={[styles.container, { backgroundColor: colors.vetLightBg }]}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        keyboardShouldPersistTaps="handled"
      >
        <GlassCard animated={true} style={styles.card}>
          <HeaderLogo subtitle={t("appSubtitle")} />

          {errorLogin && (
            <View style={styles.authErrorBox}>
              <Text style={styles.authErrorText}>{errorLogin}</Text>
            </View>
          )}

          <Text style={[styles.fieldLabel, { color: colors.textDark }]}>
            Cédula / Documento de Identidad
          </Text>
          <View style={styles.docRow}>
            <View style={styles.docTypeCol}>
              <Controller
                control={control}
                name="tipo_documento"
                rules={{ required: true }}
                render={({ field: { onChange, value } }) => (
                  <CustomSelect
                    value={value}
                    options={TIPOS_DOCUMENTO}
                    onSelect={(val) => {
                      if (errorLogin) dispatch(limpiarErrorLogin());
                      onChange(val);
                    }}
                  />
                )}
              />
            </View>

            <View style={styles.docNumCol}>
              <Controller
                control={control}
                name="documento_usuario"
                rules={{
                  required: "Debe tener entre 7 y 9 números.",
                  pattern: {
                    value: /^\d{7,9}$/,
                    message: "Debe tener entre 7 y 9 números.",
                  },
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <InputTexto
                    value={value}
                    onChangeText={(text) => {
                      if (errorLogin) dispatch(limpiarErrorLogin());
                      onChange(text.replace(/[^0-9]/g, "").slice(0, 9));
                    }}
                    onBlur={onBlur}
                    placeholder="12345678"
                    keyboardType="numeric"
                    error={errors.documento_usuario?.message}
                  />
                )}
              />
            </View>
          </View>

          <Controller
            control={control}
            name="contrasena"
            rules={{
              required: "La contraseña es obligatoria.",
              maxLength: { value: 24, message: "Máximo 24 caracteres." },
              pattern: {
                value: /^[A-Z][a-zA-Z]{3,}\d{2,}[.*#@$!%&?_+\-]+$/,
                message:
                  "Debe empezar con Mayúscula, tener al menos 4 letras, 2 números y 1 carácter especial (Ej: Clave12*).",
              },
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <InputTexto
                label="Contraseña"
                value={value}
                onChangeText={(text) => {
                  if (errorLogin) dispatch(limpiarErrorLogin());
                  onChange(text.slice(0, 24));
                }}
                onBlur={onBlur}
                placeholder="••••••••"
                secureTextEntry={true}
                error={errors.contrasena?.message}
              />
            )}
          />

          <LinkTexto
            text="¿Olvidaste tu contraseña?"
            onPress={() => setOlvidoVisible(true)}
            align="flex-end"
          />

          <BotonPrincipal
            title="Iniciar Sesión"
            onPress={handleSubmit(onSubmit)}
          />

          <View style={styles.registerContainer}>
            <LinkTexto
              text="¿No tienes cuenta? Regístrate aquí"
              onPress={() => setRegistroVisible(true)}
            />
          </View>
        </GlassCard>
      </ScrollView>

      <RegistroUsuarioModal
        visible={registroVisible}
        onClose={() => setRegistroVisible(false)}
        onRegister={handleRegisterSuccess}
      />

      <OlvidoClaveModal
        visible={olvidoVisible}
        onClose={() => setOlvidoVisible(false)}
        onRecover={handleRecoverSuccess}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: { width: "100%", maxWidth: 420 },
  fieldLabel: { fontSize: 14, fontWeight: "600", marginBottom: 6 },
  docRow: { flexDirection: "row", gap: 10, alignItems: "flex-start" },
  docTypeCol: { width: 88 },
  docNumCol: { flex: 1 },
  authErrorBox: {
    backgroundColor: "#fee2e2",
    borderColor: "#ef4444",
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 14,
  },
  authErrorText: {
    color: "#b91c1c",
    fontSize: 13,
    fontWeight: "700",
    textAlign: "center",
  },
  registerContainer: { marginTop: 16, alignItems: "center" },
});
