import { Ionicons } from "@expo/vector-icons"; // Íconos integrados en Expo
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "../../constants/colors";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* --- SECCIÓN DE BIENVENIDA --- */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>Bienvenido, Usuario 👋</Text>
          <Text style={styles.welcomeSubtitle}>
            Aquí tienes un resumen de la actividad general de la clínica.
          </Text>
        </View>

        {/* --- TARJETAS DE MÉTRICAS (2x2 Grid) --- */}
        <View style={styles.metricsGrid}>
          {/* Citas Hoy */}
          <View
            style={[
              styles.metricCard,
              { borderBottomColor: Colors.vetPrimaryBlue },
            ]}
          >
            <View
              style={[
                styles.iconContainer,
                { backgroundColor: Colors.vetPrimaryLight },
              ]}
            >
              <Ionicons
                name="calendar"
                size={24}
                color={Colors.vetPrimaryBlue}
              />
            </View>
            <View>
              <Text style={styles.metricNumber}>0</Text>
              <Text style={styles.metricLabel}>Citas Hoy</Text>
            </View>
          </View>

          {/* Pacientes Activos */}
          <View style={[styles.metricCard, { borderBottomColor: "#f97316" }]}>
            <View
              style={[styles.iconContainer, { backgroundColor: "#fff7ed" }]}
            >
              <Ionicons name="heart" size={24} color="#f97316" />
            </View>
            <View>
              <Text style={styles.metricNumber}>0</Text>
              <Text style={styles.metricLabel}>Pacientes Activos</Text>
            </View>
          </View>

          {/* Clientes Registrados */}
          <View style={[styles.metricCard, { borderBottomColor: "#22c55e" }]}>
            <View
              style={[styles.iconContainer, { backgroundColor: "#f0fdf4" }]}
            >
              <Ionicons name="people" size={24} color="#22c55e" />
            </View>
            <View>
              <Text style={styles.metricNumber}>0</Text>
              <Text style={styles.metricLabel}>Clientes Registrados</Text>
            </View>
          </View>

          {/* Por Cobrar Hoy */}
          <View style={[styles.metricCard, { borderBottomColor: "#eab308" }]}>
            <View
              style={[styles.iconContainer, { backgroundColor: "#fefce8" }]}
            >
              <Ionicons name="receipt" size={24} color="#eab308" />
            </View>
            <View>
              <Text style={styles.metricNumber}>$0</Text>
              <Text style={styles.metricLabel}>Por Cobrar Hoy</Text>
            </View>
          </View>
        </View>

        {/* --- SECCIÓN PRÓXIMAS CITAS --- */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Próximas Citas</Text>
            <TouchableOpacity>
              <Text style={styles.linkText}>Ver todas →</Text>
            </TouchableOpacity>
          </View>

          {/* Muestra adaptada de citas en formato lista para móvil */}
          <View style={styles.appointmentItem}>
            <View style={styles.patientAvatar}>
              <Text style={styles.avatarText}>M</Text>
            </View>
            <View style={styles.appointmentInfo}>
              <Text style={styles.patientName}>Max (Perro)</Text>
              <Text style={styles.clientName}>Dueño: Carlos Pérez</Text>
              <Text style={styles.appointmentDate}>
                10:30 AM - Consulta General
              </Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Pendiente</Text>
            </View>
          </View>
        </View>

        {/* --- PRÓXIMAS VACUNAS --- */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.titleWithIcon}>
              <Ionicons
                name="calendar-outline"
                size={20}
                color={Colors.vetPrimaryBlue}
              />
              <Text style={[styles.sectionTitle, { marginLeft: 8 }]}>
                Próximas Vacunas
              </Text>
            </View>
            <View style={styles.badgeCount}>
              <Text style={styles.badgeCountText}>0</Text>
            </View>
          </View>
          <Text style={styles.emptyText}>
            No hay vacunas pendientes para hoy.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.vetLightBg,
  },
  scrollContent: {
    padding: 20,
  },
  welcomeSection: {
    marginBottom: 20,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: Colors.vetDeepBlue,
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 4,
  },
  metricsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  metricCard: {
    width: "48%",
    backgroundColor: Colors.vetNeutralWhite,
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderBottomWidth: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  metricNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: Colors.vetSecondaryBlue,
  },
  metricLabel: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 2,
  },
  sectionCard: {
    backgroundColor: Colors.vetNeutralWhite,
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: Colors.vetDeepBlue,
  },
  titleWithIcon: {
    flexDirection: "row",
    alignItems: "center",
  },
  linkText: {
    color: Colors.vetPrimaryBlue,
    fontWeight: "600",
    fontSize: 13,
  },
  appointmentItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  patientAvatar: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: Colors.vetPrimaryBlue,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  avatarText: {
    color: Colors.vetNeutralWhite,
    fontWeight: "bold",
    fontSize: 16,
  },
  appointmentInfo: {
    flex: 1,
  },
  patientName: {
    fontSize: 14,
    fontWeight: "bold",
    color: Colors.vetDeepBlue,
  },
  clientName: {
    fontSize: 12,
    color: "#64748b",
  },
  appointmentDate: {
    fontSize: 11,
    color: Colors.vetPrimaryBlue,
    marginTop: 2,
  },
  statusBadge: {
    backgroundColor: "#fef3c7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: "#d97706",
    fontSize: 11,
    fontWeight: "600",
  },
  badgeCount: {
    backgroundColor: Colors.vetPrimaryBlue,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeCountText: {
    color: Colors.vetNeutralWhite,
    fontSize: 12,
    fontWeight: "bold",
  },
  emptyText: {
    color: "#94a3b8",
    fontSize: 13,
    fontStyle: "italic",
  },
});
