// src/components/LinkTexto.jsx
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { Colors } from "../constants/colors";

export default function LinkTexto({ text, onPress, align = "center" }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={{ alignSelf: align }}
    >
      <Text style={styles.linkText}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  linkText: {
    color: Colors.vetPrimaryBlue,
    fontSize: 14,
    fontWeight: "600",
    marginVertical: 8,
  },
});
