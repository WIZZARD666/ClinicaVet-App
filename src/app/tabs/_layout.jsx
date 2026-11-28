// src/app/tabs/_layout.jsx
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLanguage } from "../../constants/LanguageContext";
import { useTheme } from "../../constants/ThemeContext";

function TabIconWithTopBorder({
  focused,
  color,
  activeName,
  inactiveName,
  size = 22,
}) {
  return (
    <View style={styles.iconContainer}>
      <View
        style={[
          styles.topIndicator,
          { backgroundColor: focused ? color : "transparent" },
        ]}
      />
      <Ionicons
        name={focused ? activeName : inactiveName}
        size={size}
        color={color}
      />
    </View>
  );
}

export default function TabLayout() {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();
  const insets = useSafeAreaInsets();

  const bottomPadding = Math.max(insets.bottom, 8);
  const barHeight = 64 + bottomPadding;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: [
          styles.tabBar,
          {
            height: barHeight,
            paddingBottom: bottomPadding,
            backgroundColor: isDarkMode ? "#1e293b" : "#ffffff",
            borderTopColor: isDarkMode ? "#334155" : "#e2e8f0",
            shadowColor: isDarkMode ? "#000000" : "#0f172a",
          },
        ],
        tabBarActiveTintColor: colors.vetPrimaryBlue,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      {/* 1. Inicio */}
      <Tabs.Screen
        name="dashboard"
        options={{
          title: t("home") || "Inicio",
          tabBarIcon: ({ color, focused }) => (
            <TabIconWithTopBorder
              focused={focused}
              color={color}
              activeName="home"
              inactiveName="home-outline"
            />
          ),
        }}
      />

      {/* 2. Pacientes */}
      <Tabs.Screen
        name="pacientes"
        options={{
          title: t("patients") || "Pacientes",
          tabBarIcon: ({ color, focused }) => (
            <TabIconWithTopBorder
              focused={focused}
              color={color}
              activeName="paw"
              inactiveName="paw-outline"
            />
          ),
        }}
      />

      {/* 3. Historias (Centro estilo Cashea) */}
      <Tabs.Screen
        name="historias"
        options={{
          title: "Historias",
          tabBarIcon: ({ focused }) => (
            <View
              style={[
                styles.centerFab,
                {
                  backgroundColor: focused ? "#0284c7" : colors.vetPrimaryBlue,
                  borderColor: isDarkMode ? "#1e293b" : "#ffffff",
                  shadowColor: colors.vetPrimaryBlue,
                },
              ]}
            >
              <Ionicons name="document-text" size={25} color="#ffffff" />
            </View>
          ),
        }}
      />

      {/* 4. Citas */}
      <Tabs.Screen
        name="citas"
        options={{
          title: "Citas",
          tabBarIcon: ({ color, focused }) => (
            <TabIconWithTopBorder
              focused={focused}
              color={color}
              activeName="calendar"
              inactiveName="calendar-outline"
            />
          ),
        }}
      />

      {/* 5. Perfil */}
      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, focused }) => (
            <TabIconWithTopBorder
              focused={focused}
              color={color}
              activeName="person"
              inactiveName="person-outline"
            />
          ),
        }}
      />

      {/* Rutas accesibles desde el menú hamburguesa manteniendo la barra inferior */}
      <Tabs.Screen
        name="clientes"
        options={{
          title: "Clientes",
          tabBarItemStyle: { display: "none" },
        }}
      />
      <Tabs.Screen
        name="pagos"
        options={{
          title: "Pagos",
          tabBarItemStyle: { display: "none" },
        }}
      />
      <Tabs.Screen
        name="modulos"
        options={{
          tabBarItemStyle: { display: "none" },
        }}
      />
      <Tabs.Screen
        name="home"
        options={{
          tabBarItemStyle: { display: "none" },
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    borderTopWidth: 1,
    elevation: 16,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    paddingTop: 0,
  },
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    paddingTop: 6,
  },
  topIndicator: {
    position: "absolute",
    top: 0,
    width: 34,
    height: 3.5,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: "700",
    marginTop: 2,
  },
  centerFab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    marginTop: -22,
    borderWidth: 4,
    elevation: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
});
