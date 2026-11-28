// src/components/GlassCard.jsx
import { MotiView } from "moti";
import { StyleSheet, View } from "react-native";
import { useTheme } from "../constants/ThemeContext";

export default function GlassCard({
  children,
  style,
  animated = false,
  delay = 0,
  solid = false,
}) {
  const { colors, isDarkMode } = useTheme();

  const bgColor = solid
    ? isDarkMode
      ? "#1e293b"
      : "#ffffff"
    : isDarkMode
      ? "rgba(30, 41, 59, 0.92)"
      : "rgba(255, 255, 255, 0.94)";

  const cardStyle = [
    styles.card,
    {
      backgroundColor: bgColor,
      borderColor: isDarkMode ? "#334155" : "#e2e8f0",
      shadowColor: isDarkMode ? "#000000" : colors.vetDeepBlue,
    },
    style,
  ];

  if (animated) {
    return (
      <MotiView
        from={{ opacity: 0, translateY: 12, scale: 0.98 }}
        animate={{ opacity: 1, translateY: 0, scale: 1 }}
        transition={{ type: "timing", duration: 380, delay }}
        style={cardStyle}
      >
        {children}
      </MotiView>
    );
  }

  return <View style={cardStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 12,
    elevation: 6,
  },
});
