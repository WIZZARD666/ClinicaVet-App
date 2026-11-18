// src/components/HeaderLogo.jsx
import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/colors";

export default function HeaderLogo({ subtitle = "Sistema de Gestión Médica" }) {
  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <Text style={styles.iconText}>🐾</Text>
      </View>
      <Text style={styles.title}>Ana María Camacaro</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 24,
  },
  iconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.vetPrimaryLight,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 2,
    borderColor: Colors.vetPrimaryBlue,
  },
  iconText: {
    fontSize: 32,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: Colors.vetDeepBlue,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: Colors.vetSecondaryBlue,
    marginTop: 2,
  },
});
