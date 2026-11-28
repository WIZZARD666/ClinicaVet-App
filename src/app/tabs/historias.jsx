// src/app/historias.jsx
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import DashboardHeader from "../../components/DashboardHeader";
import DataTable from "../../components/DataTable";
import HistoriaModal from "../../components/HistoriaModal";
import MenuModulosModal from "../../components/MenuModulosModal";
import ScrollRefresh from "../../components/ScrollRefresh";
import StatusBadge from "../../components/StatusBadge";
import { useLanguage } from "../../constants/LanguageContext";
import { useTheme } from "../../constants/ThemeContext";
import { useRefresh } from "../../hooks/useRefresh";
import {
  agregarHistoria,
  editarHistoria,
  eliminarHistoria,
} from "../../store/historiasSlice";

export default function HistoriasScreen() {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();
  const dispatch = useDispatch();

  const historias = useSelector((state) => state.historias.lista);
  const pacientes = useSelector((state) => state.pacientes.lista);
  const clientes = useSelector((state) => state.clientes.lista);

  const [modalVisible, setModalVisible] = useState(false);
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [editingHistoria, setEditingHistoria] = useState(null);
  const [tableLoading, setTableLoading] = useState(false);

  const { refreshing, onRefresh } = useRefresh(async () => {
    setTableLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setTableLoading(false);
  });

  // Enriquecemos cada historia con los datos del paciente y dueño para que la búsqueda de DataTable funcione por nombre de mascota
  const historiasEnriquecidas = historias.map((hc, index) => {
    const paciente = pacientes.find(
      (p) => String(p.id) === String(hc.id_paciente),
    );
    const dueno = clientes.find(
      (c) => String(c.id) === String(paciente?.id_cliente),
    );
    return {
      ...hc,
      numeroHistoria: `HC-2026-${String(historias.length - index).padStart(3, "0")}`,
      pacienteNombre: paciente ? paciente.nombre : "Paciente",
      pacienteEspecie: paciente
        ? `${paciente.especie} (${paciente.raza})`
        : "Mascota",
      duenoNombre: dueno ? `${dueno.nombre} ${dueno.apellido}` : "No asignado",
      status: "Activa",
    };
  });

  const handleSaveHistoria = (formData) => {
    if (editingHistoria) {
      dispatch(editarHistoria(formData));
    } else {
      dispatch(agregarHistoria(formData));
    }
  };

  const columns = [
    {
      key: "historiaHeader",
      render: (item) => (
        <View style={styles.headerRow}>
          <View
            style={[
              styles.hcCodeBadge,
              {
                backgroundColor: isDarkMode
                  ? "#1e293b"
                  : colors.vetPrimaryLight,
              },
            ]}
          >
            <Ionicons
              name="document-text"
              size={14}
              color={colors.vetPrimaryBlue}
            />
            <Text style={[styles.hcCodeText, { color: colors.vetPrimaryBlue }]}>
              {item.numeroHistoria}
            </Text>
          </View>
          <StatusBadge status={item.status} />
        </View>
      ),
    },
    {
      key: "bodyContent",
      render: (item) => (
        <View style={styles.hcBody}>
          <Text style={[styles.patientTitle, { color: colors.textDark }]}>
            {item.pacienteNombre}{" "}
            <Text style={[styles.speciesSubtitle, { color: colors.textMuted }]}>
              • {item.pacienteEspecie} • Dueño: {item.duenoNombre}
            </Text>
          </Text>

          <View style={styles.sectionBlock}>
            <Text style={[styles.subLabel, { color: colors.vetSecondaryBlue }]}>
              Alergias Conocidas:
            </Text>
            <Text style={[styles.descText, { color: colors.textDark }]}>
              {item.alergias_conocidas || "Ninguna registrada"}
            </Text>
          </View>

          <View style={styles.sectionBlock}>
            <Text style={[styles.subLabel, { color: colors.vetSecondaryBlue }]}>
              Enfermedades Previas:
            </Text>
            <Text style={[styles.descText, { color: colors.textMuted }]}>
              {item.enfermedades_previas || "Ninguna registrada"}
            </Text>
          </View>

          <View style={styles.sectionBlock}>
            <Text style={[styles.subLabel, { color: colors.vetSecondaryBlue }]}>
              Cirugías Previas:
            </Text>
            <Text style={[styles.descText, { color: colors.textMuted }]}>
              {item.cirugias_previas || "Ninguna registrada"}
            </Text>
          </View>

          <View style={styles.sectionBlock}>
            <Text style={[styles.subLabel, { color: colors.vetSecondaryBlue }]}>
              Dieta Habitual:
            </Text>
            <Text style={[styles.descText, { color: colors.textMuted }]}>
              {item.dieta_habitual || "No especificada"}
            </Text>
          </View>

          <View style={styles.footerLine}>
            <Text style={[styles.dateText, { color: colors.textMuted }]}>
              🕒 Actualizado: {item.fecha_actualizacion}
            </Text>
            <Text style={[styles.doctorText, { color: colors.vetPrimaryBlue }]}>
              Dra. Ana María Camacaro
            </Text>
          </View>
        </View>
      ),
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
            {t("medicalRecords")}
          </Text>
          <Text style={[styles.welcomeSubtitle, { color: colors.textMuted }]}>
            Expedientes médicos, antecedentes y dieta habitual
          </Text>
        </View>

        <DataTable
          data={historiasEnriquecidas}
          columns={columns}
          searchKeys={[
            "pacienteNombre",
            "duenoNombre",
            "numeroHistoria",
            "alergias_conocidas",
            "enfermedades_previas",
            "cirugias_previas",
            "dieta_habitual",
          ]}
          filterOptions={["Todos", "Activa"]}
          filterKey="status"
          onEdit={(hc) => {
            setEditingHistoria(hc);
            setModalVisible(true);
          }}
          onDelete={(hc) => dispatch(eliminarHistoria(hc.id))}
          onAddNew={() => {
            setEditingHistoria(null);
            setModalVisible(true);
          }}
          addNewLabel="Nueva Historia"
          loading={tableLoading}
          emptyMessage="No se encontraron expedientes médicos con ese criterio."
        />
      </ScrollRefresh>

      <HistoriaModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSaveHistoria}
        initialData={editingHistoria}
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
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  hcCodeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  hcCodeText: { fontSize: 12, fontWeight: "800" },
  hcBody: { gap: 4 },
  patientTitle: { fontSize: 16, fontWeight: "800", marginBottom: 2 },
  speciesSubtitle: { fontSize: 12, fontWeight: "normal" },
  sectionBlock: { marginTop: 4 },
  subLabel: {
    fontSize: 11,
    fontWeight: "700",
    marginBottom: 1,
    textTransform: "uppercase",
  },
  descText: { fontSize: 13, lineHeight: 18 },
  footerLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    paddingTop: 8,
  },
  dateText: { fontSize: 11 },
  doctorText: { fontSize: 11, fontWeight: "700" },
});
