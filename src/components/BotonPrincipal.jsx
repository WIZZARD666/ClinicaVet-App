// src/components/BotonPrincipal.jsx
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Colors } from "../constants/colors";

export default function BotonPrincipal({ title, onPress, disabled = false }) {
  return (
    <TouchableOpacity
      style={[styles.button, disabled && styles.disabledButton]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: 50,
    backgroundColor: Colors.vetPrimaryBlue,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
    elevation: 3,
    shadowColor: Colors.vetDeepBlue,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  disabledButton: {
    backgroundColor: Colors.textMuted,
  },
  buttonText: {
    color: Colors.vetNeutralWhite,
    fontSize: 16,
    fontWeight: "bold",
  },
});
