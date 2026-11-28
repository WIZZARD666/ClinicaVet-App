// src/components/OlvidoClaveModal.jsx
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";
import { useTheme } from "../constants/ThemeContext";
import BaseFormModal from "./BaseFormModal";
import CustomInput from "./CustomInput";
import InputTexto from "./InputTexto";

const REGEX_CORREO = /^[\w\.-]+@[\w\.-]+\.\w+$/;
const REGEX_CLAVE = /^[A-Z][a-zA-Z]{3,}\d{2,}[.*#@$!%&?_+\-]+$/;

export default function OlvidoClaveModal({ visible, onClose, onRecover }) {
  const { colors, isDarkMode } = useTheme();
  const usuarios = useSelector((state) => state.auth.usuarios);

  const [paso, setPaso] = useState(1); // 1: Correo | 2: Código | 3: Nueva clave
  const [correo, setCorreo] = useState("");
  const [codigoGenerado, setCodigoGenerado] = useState("");
  const [codigoIngresado, setCodigoIngresado] = useState("");
  const [nuevaClave, setNuevaClave] = useState("");
  const [confirmarClave, setConfirmarClave] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (visible) {
      setPaso(1);
      setCorreo("");
      setCodigoGenerado("");
      setCodigoIngresado("");
      setNuevaClave("");
      setConfirmarClave("");
      setErrorMsg("");
    }
  }, [visible]);

  const handlePasoSiguiente = () => {
    setErrorMsg("");

    // PASO 1: Validar correo y verificar que exista en Redux
    if (paso === 1) {
      const mail = correo.trim();
      if (!mail || mail.length > 32 || !REGEX_CORREO.test(mail)) {
        setErrorMsg("Correo electrónico no válido (Max 32).");
        return;
      }
      const existe = usuarios.find(
        (u) => u.correo.toLowerCase() === mail.toLowerCase(),
      );
      if (!existe) {
        setErrorMsg("No encontramos ninguna cuenta asociada a este correo.");
        return;
      }
      const code = String(Math.floor(100000 + Math.random() * 900000));
      setCodigoGenerado(code);
      setPaso(2);
      return;
    }

    // PASO 2: Validar el código de 6 dígitos
    if (paso === 2) {
      if (codigoIngresado.trim() !== codigoGenerado) {
        setErrorMsg(
          "El código ingresado es incorrecto. Verifica e intenta de nuevo.",
        );
        return;
      }
      setPaso(3);
      return;
    }

    // PASO 3: Validar nueva contraseña + confirmación y actualizar en Redux
    if (paso === 3) {
      if (!REGEX_CLAVE.test(nuevaClave)) {
        setErrorMsg(
          "Debe iniciar con Mayúscula, mínimo 4 letras, 2 números y 1 carácter especial.",
        );
        return;
      }
      if (nuevaClave !== confirmarClave) {
        setErrorMsg("Las contraseñas no coinciden.");
        return;
      }
      onRecover({ correo: correo.trim(), nuevaClave });
      onClose();
    }
  };

  const titulosPaso = {
    1: "Recuperar Contraseña (1/3)",
    2: "Verificar Código (2/3)",
    3: "Nueva Contraseña (3/3)",
  };

  const labelsBoton = {
    1: "Enviar Código",
    2: "Validar Código",
    3: "Cambiar Contraseña",
  };

  return (
    <BaseFormModal
      visible={visible}
      title={titulosPaso[paso]}
      submitLabel={labelsBoton[paso]}
      onClose={onClose}
      onSubmit={handlePasoSiguiente}
      skeletonCount={3}
    >
      {/* Barra visual de progreso de 3 pasos */}
      <View style={styles.stepsRow}>
        {[1, 2, 3].map((num) => (
          <View
            key={num}
            style={[
              styles.stepDot,
              {
                backgroundColor:
                  paso >= num ? colors.vetPrimaryBlue : colors.borderLight,
              },
            ]}
          />
        ))}
      </View>

      {errorMsg ? (
        <View style={styles.errBox}>
          <Text style={styles.errText}>{errorMsg}</Text>
        </View>
      ) : null}

      {paso === 1 && (
        <View>
          <Text style={[styles.helperText, { color: colors.textMuted }]}>
            Ingresa el correo electrónico registrado en tu cuenta para enviarte
            un código de verificación.
          </Text>
          <CustomInput
            label="Correo Electrónico"
            value={correo}
            onChangeText={(txt) => setCorreo(txt.slice(0, 32))}
            placeholder="doctora@veterinaria.com"
            keyboardType="email-address"
            autoCapitalize="none"
            icon="mail-outline"
          />
        </View>
      )}

      {paso === 2 && (
        <View>
          <View
            style={[
              styles.simBanner,
              {
                backgroundColor: isDarkMode
                  ? "rgba(14, 165, 233, 0.16)"
                  : "#e0f2fe",
                borderColor: colors.vetPrimaryBlue,
              },
            ]}
          >
            <Text style={[styles.simTitle, { color: colors.vetPrimaryBlue }]}>
              📩 Código enviado a {correo}
            </Text>
            <Text style={[styles.simCode, { color: colors.textDark }]}>
              Código de verificación (Modo Demo): {codigoGenerado}
            </Text>
          </View>

          <CustomInput
            label="Código de Verificación (6 dígitos)"
            value={codigoIngresado}
            onChangeText={(txt) =>
              setCodigoIngresado(txt.replace(/[^0-9]/g, "").slice(0, 6))
            }
            placeholder="000000"
            keyboardType="numeric"
            icon="shield-checkmark-outline"
          />
        </View>
      )}

      {paso === 3 && (
        <View>
          <Text style={[styles.helperText, { color: colors.textMuted }]}>
            Crea una nueva contraseña segura para tu cuenta ({correo}).
          </Text>
          <InputTexto
            label="Nueva Contraseña"
            value={nuevaClave}
            onChangeText={(txt) => setNuevaClave(txt.slice(0, 24))}
            placeholder="Ej: Nueva12*"
            secureTextEntry={true}
          />
          <InputTexto
            label="Confirmar Nueva Contraseña"
            value={confirmarClave}
            onChangeText={(txt) => setConfirmarClave(txt.slice(0, 24))}
            placeholder="Repite la contraseña"
            secureTextEntry={true}
          />
        </View>
      )}
    </BaseFormModal>
  );
}

const styles = StyleSheet.create({
  stepsRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  stepDot: { flex: 1, height: 5, borderRadius: 4 },
  helperText: { fontSize: 13, lineHeight: 19, marginBottom: 14 },
  errBox: {
    backgroundColor: "#fee2e2",
    borderColor: "#ef4444",
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
  errText: {
    color: "#b91c1c",
    fontSize: 12,
    fontWeight: "700",
    textAlign: "center",
  },
  simBanner: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  simTitle: { fontSize: 12, fontWeight: "700" },
  simCode: { fontSize: 15, fontWeight: "800", marginTop: 4 },
});
