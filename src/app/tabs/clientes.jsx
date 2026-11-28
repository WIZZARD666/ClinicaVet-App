// src/app/clientes.jsx
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import ClienteModal from "../../components/ClienteModal";
import DashboardHeader from "../../components/DashboardHeader";
import DataTable from "../../components/DataTable";
import MenuModulosModal from "../../components/MenuModulosModal";
import ScrollRefresh from "../../components/ScrollRefresh";
import StatusBadge from "../../components/StatusBadge";
import { useLanguage } from "../../constants/LanguageContext";
import { useTheme } from "../../constants/ThemeContext";
import { useRefresh } from "../../hooks/useRefresh";
import {
  agregarCliente,
  editarCliente,
  eliminarCliente,
} from "../../store/clientesSlice";

export default function ClientesScreen() {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();
  const dispatch = useDispatch();

  const clientes = useSelector((state) => state.clientes.lista);
  const pacientes = useSelector((state) => state.pacientes.lista);

  const [modalVisible, setModalVisible] = useState(false);
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [tableLoading, setTableLoading] = useState(false);

  const { refreshing, onRefresh } = useRefresh(async () => {
    setTableLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setTableLoading(false);
  });

  const handleSaveClient = (clientData) => {
    if (editingClient) {
      dispatch(editarCliente(clientData));
    } else {
      dispatch(agregarCliente(clientData));
    }
  };

  const columns = [
    {
      key: "nombreCompleto",
      render: (item) => {
        const mascotasDelCliente = pacientes
          .filter((p) => String(p.id_cliente) === String(item.id))
          .map((p) => `${p.nombre} (${p.especie})`)
          .join(", ");

        return (
          <View style={styles.clientMainRow}>
            <View
              style={[
                styles.avatarBox,
                {
                  backgroundColor: isDarkMode
                    ? "#1e3a8a"
                    : colors.vetPrimaryLight,
                },
              ]}
            >
              <Text
                style={[styles.avatarText, { color: colors.vetPrimaryBlue }]}
              >
                {item.nombre.charAt(0)}
                {item.apellido.charAt(0)}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.nameStatusRow}>
                <Text style={[styles.clientName, { color: colors.textDark }]}>
                  {item.nombre} {item.apellido}
                </Text>
                <StatusBadge status={item.status} />
              </View>
              <Text
                style={[styles.petInfo, { color: colors.vetSecondaryBlue }]}
              >
                🐾 Mascotas:{" "}
                {mascotasDelCliente || item.mascotas || "Sin mascota asignada"}
              </Text>
            </View>
          </View>
        );
      },
    },
    {
      key: "contactInfo",
      render: (item) => (
        <View style={styles.contactDetails}>
          <View style={styles.infoLine}>
            <Ionicons
              name="call-outline"
              size={13}
              color={colors.vetPrimaryBlue}
            />
            <Text style={[styles.contactText, { color: colors.textDark }]}>
              {item.telefono}
            </Text>
          </View>
          <View style={styles.infoLine}>
            <Ionicons
              name="mail-outline"
              size={13}
              color={colors.vetPrimaryBlue}
            />
            <Text style={[styles.contactText, { color: colors.textMuted }]}>
              {item.correo}
            </Text>
          </View>
          <View style={styles.infoLine}>
            <Ionicons
              name="location-outline"
              size={13}
              color={colors.vetPrimaryBlue}
            />
            <Text
              style={[styles.contactText, { color: colors.textMuted }]}
              numberOfLines={1}
            >
              {item.direccion}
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
            {t("clients")}
          </Text>
          <Text style={[styles.welcomeSubtitle, { color: colors.textMuted }]}>
            Gestión de clientes
          </Text>
        </View>

        <DataTable
          data={clientes}
          columns={columns}
          searchKeys={["nombre", "apellido", "telefono", "correo", "direccion"]}
          filterOptions={["Todos", "Activo", "Inactivo"]}
          filterKey="status"
          onEdit={(client) => {
            setEditingClient(client);
            setModalVisible(true);
          }}
          onDelete={(client) => dispatch(eliminarCliente(client.id))}
          onAddNew={() => {
            setEditingClient(null);
            setModalVisible(true);
          }}
          addNewLabel={t("newRegister")}
          loading={tableLoading}
          emptyMessage="No se encontraron clientes registrados con ese criterio."
        />
      </ScrollRefresh>

      <ClienteModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSaveClient}
        initialData={editingClient}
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
  clientMainRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 8,
  },
  avatarBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { fontSize: 15, fontWeight: "800" },
  nameStatusRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  clientName: { fontSize: 16, fontWeight: "800" },
  petInfo: { fontSize: 12, fontWeight: "600", marginTop: 3 },
  contactDetails: { gap: 4, marginTop: 4 },
  infoLine: { flexDirection: "row", alignItems: "center", gap: 6 },
  contactText: { fontSize: 12 },
});
