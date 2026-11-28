// src/components/CambiarClaveModal.jsx
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import BaseFormModal from "./BaseFormModal";
import InputTexto from "./InputTexto";

const REGEX_CLAVE = /^[A-Z][a-zA-Z]{3,}\d{2,}[.*#@$!%&?_+\-]+$/;

export default function CambiarClaveModal({
  visible,
  onClose,
  onChangePassword,
  claveActualReal,
}) {
  const [actual, setActual] = useState("");
  const [nueva, setNueva] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (visible) {
      setActual("");
      setNueva("");
      setConfirmar("");
      setErrorMsg("");
    }
  }, [visible]);

  const handleConfirm = () => {
    setErrorMsg("");

    if (!actual) {
      setErrorMsg("Debes ingresar tu contraseña actual.");
      return;
    }
    if (claveActualReal && actual !== claveActualReal) {
      setErrorMsg("La contraseña actual ingresada es incorrecta.");
      return;
    }
    if (!REGEX_CLAVE.test(nueva)) {
      setErrorMsg(
        "Debe iniciar con Mayúscula, mínimo 4 letras, 2 números y 1 carácter especial.",
      );
      return;
    }
    if (nueva === actual) {
      setErrorMsg("La nueva contraseña debe ser diferente a la actual.");
      return;
    }
    if (nueva !== confirmar) {
      setErrorMsg("La confirmación de la nueva contraseña no coincide.");
      return;
    }

    onChangePassword(nueva);
    onClose();
  };

  return (
    <BaseFormModal
      visible={visible}
      title="Cambiar Contraseña"
      submitLabel="Actualizar Clave"
      onClose={onClose}
      onSubmit={handleConfirm}
      skeletonCount={3}
    >
      {errorMsg ? (
        <View style={styles.errBox}>
          <Text style={styles.errText}>{errorMsg}</Text>
        </View>
      ) : null}

      <InputTexto
        label="Contraseña Actual"
        value={actual}
        onChangeText={(txt) => setActual(txt.slice(0, 24))}
        placeholder="••••••••"
        secureTextEntry={true}
      />

      <InputTexto
        label="Nueva Contraseña"
        value={nueva}
        onChangeText={(txt) => setNueva(txt.slice(0, 24))}
        placeholder="Ej: Nueva12*"
        secureTextEntry={true}
      />

      <InputTexto
        label="Confirmar Nueva Contraseña"
        value={confirmar}
        onChangeText={(txt) => setConfirmar(txt.slice(0, 24))}
        placeholder="Repite la nueva contraseña"
        secureTextEntry={true}
      />
    </BaseFormModal>
  );
}

const styles = StyleSheet.create({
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
});
