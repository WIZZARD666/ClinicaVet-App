// src/app/pacientes.jsx
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import DashboardHeader from "../../components/DashboardHeader";
import DataTable from "../../components/DataTable";
import MenuModulosModal from "../../components/MenuModulosModal";
import PacienteModal from "../../components/PacienteModal";
import ScrollRefresh from "../../components/ScrollRefresh";
import StatusBadge from "../../components/StatusBadge";
import { useLanguage } from "../../constants/LanguageContext";
import { useTheme } from "../../constants/ThemeContext";
import { useRefresh } from "../../hooks/useRefresh";
import {
  agregarPaciente,
  editarPaciente,
  eliminarPaciente,
} from "../../store/pacientesSlice";

export default function PacientesScreen() {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();
  const dispatch = useDispatch();

  const pacientes = useSelector((state) => state.pacientes.lista);
  const clientes = useSelector((state) => state.clientes.lista);

  const [modalVisible, setModalVisible] = useState(false);
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [loading, setLoading] = useState(false);

  const { refreshing, onRefresh } = useRefresh(async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setLoading(false);
  });

  const handleSavePatient = (formData) => {
    if (editingPatient) {
      dispatch(editarPaciente(formData));
    } else {
      dispatch(agregarPaciente(formData));
    }
  };

  const columns = [
    {
      key: "pacienteHeader",
      render: (item) => (
        <View style={styles.petHeaderRow}>
          <View
            style={[
              styles.petIconBox,
              {
                backgroundColor:
                  item.especie === "Felino"
                    ? isDarkMode
                      ? "#4c1d95"
                      : "#f3e8ff"
                    : isDarkMode
                      ? "#0c4a6e"
                      : colors.vetPrimaryLight,
              },
            ]}
          >
            <Ionicons
              name={item.especie === "Felino" ? "paw" : "paw-outline"}
              size={22}
              color={
                item.especie === "Felino" ? "#a855f7" : colors.vetPrimaryBlue
              }
            />
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.nameBadgeRow}>
              <Text style={[styles.petName, { color: colors.textDark }]}>
                {item.nombre}
              </Text>
              <StatusBadge status={item.status} />
            </View>
            <Text
              style={[styles.petDetails, { color: colors.vetSecondaryBlue }]}
            >
              {item.especie} • {item.raza} •{" "}
              {item.sexo === "M" ? "Macho" : "Hembra"} • Color: {item.color}
            </Text>
          </View>
        </View>
      ),
    },
    {
      key: "ownerDetails",
      render: (item) => {
        const dueno = clientes.find(
          (c) => String(c.id) === String(item.id_cliente),
        );
        return (
          <View style={styles.detailsBox}>
            <View style={styles.line}>
              <Ionicons
                name="person-outline"
                size={13}
                color={colors.vetPrimaryBlue}
              />
              <Text style={[styles.detailText, { color: colors.textDark }]}>
                Dueño:{" "}
                {dueno
                  ? `${dueno.nombre} ${dueno.apellido} (${dueno.telefono})`
                  : "No asignado"}
              </Text>
            </View>
            <View style={styles.line}>
              <Ionicons
                name="calendar-outline"
                size={13}
                color={colors.vetPrimaryBlue}
              />
              <Text style={[styles.detailText, { color: colors.textMuted }]}>
                Nac: {item.fecha_nacimiento} • Esterilizado:{" "}
                {String(item.esterilizado) === "1" ? "Sí" : "No"}
              </Text>
            </View>
          </View>
        );
      },
    },
  ];

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={[styles.container, { backgroundColor: colors.vetLightBg }]}
    >
      <View style={styles.headerContainer}>
        <DashboardHeader onOpenMenu={() => setMenuModalVisible(true)} />
      </View>

      <ScrollRefresh
        refreshing={refreshing}
        onRefresh={onRefresh}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.welcomeSection}>
          <Text style={[styles.welcomeTitle, { color: colors.vetDeepBlue }]}>
            {t("patients")}
          </Text>
          <Text style={[styles.welcomeSubtitle, { color: colors.textMuted }]}>
            Registro de mascotas, razas y datos clínicos
          </Text>
        </View>

        <DataTable
          data={pacientes}
          columns={columns}
          searchKeys={["nombre", "especie", "raza", "color"]}
          filterOptions={["Todos", "Canino", "Felino", "Tratamiento", "Sano"]}
          filterKey="especie"
          onEdit={(pet) => {
            setEditingPatient(pet);
            setModalVisible(true);
          }}
          onDelete={(pet) => dispatch(eliminarPaciente(pet.id))}
          onAddNew={() => {
            setEditingPatient(null);
            setModalVisible(true);
          }}
          addNewLabel="Nuevo Paciente"
          loading={loading}
          emptyMessage="No se encontraron mascotas registradas con ese criterio."
        />
      </ScrollRefresh>

      <PacienteModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSavePatient}
        initialData={editingPatient}
      />

      <MenuModulosModal
        visible={menuModalVisible}
        onClose={() => setMenuModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerContainer: { paddingHorizontal: 20, paddingTop: 8 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 110 },
  welcomeSection: { marginBottom: 16, paddingHorizontal: 2 },
  welcomeSubtitle: { fontSize: 13, fontWeight: "600", letterSpacing: 0.2 },
  welcomeTitle: {
    fontSize: 23,
    fontWeight: "800",
    letterSpacing: -0.3,
    marginTop: 2,
  },
  petHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 8,
  },
  petIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  nameBadgeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  petName: { fontSize: 16, fontWeight: "800" },
  petDetails: { fontSize: 12, fontWeight: "600", marginTop: 3 },
  detailsBox: { gap: 4, marginTop: 2 },
  line: { flexDirection: "row", alignItems: "center", gap: 6 },
  detailText: { fontSize: 12 },
});
