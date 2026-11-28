// src/app/pagos.jsx
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import DashboardHeader from "../../components/DashboardHeader";
import DataTable from "../../components/DataTable";
import GlassCard from "../../components/GlassCard";
import MenuModulosModal from "../../components/MenuModulosModal";
import PagoModal from "../../components/PagoModal";
import ScrollRefresh from "../../components/ScrollRefresh";
import StatusBadge from "../../components/StatusBadge";
import { useLanguage } from "../../constants/LanguageContext";
import { useTheme } from "../../constants/ThemeContext";
import { useRefresh } from "../../hooks/useRefresh";
import { marcarCitaPagada } from "../../store/citasSlice";
import {
  actualizarTasaBcv,
  eliminarPago,
  registrarPago,
} from "../../store/pagosSlice";

export default function PagosScreen() {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();
  const dispatch = useDispatch();

  const pagos = useSelector((state) => state.pagos.lista);
  const tasaBcv = useSelector((state) => state.pagos.tasa_bcv);

  const [tasaInput, setTasaInput] = useState(tasaBcv);
  const [modalVisible, setModalVisible] = useState(false);
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const { refreshing, onRefresh } = useRefresh(async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setLoading(false);
  });

  const handleActualizarTasaRapida = () => {
    if (
      !/^[0-9]+(\.[0-9]{1,2})?$/.test(tasaInput) ||
      parseFloat(tasaInput) <= 0
    ) {
      const msg = "Ingrese una tasa BCV válida (ej: 52.40).";
      Platform.OS === "web" ? window.alert(msg) : Alert.alert("Error", msg);
      return;
    }
    dispatch(actualizarTasaBcv(tasaInput));
    const okMsg = `Tasa BCV del día actualizada a Bs. ${tasaInput}`;
    Platform.OS === "web"
      ? window.alert(okMsg)
      : Alert.alert("Tasa BCV", okMsg);
  };

  const handleSavePago = (pagoData) => {
    dispatch(registrarPago(pagoData));
    dispatch(marcarCitaPagada(pagoData.id_cita));
    setTasaInput(pagoData.tasa_utilizada);
  };

  const columns = [
    {
      key: "pagoHeader",
      render: (item) => (
        <View style={styles.headerRow}>
          <View style={styles.invoiceBox}>
            <View
              style={[
                styles.invoiceBadge,
                { backgroundColor: isDarkMode ? "#134e4a" : "#ccfbf1" },
              ]}
            >
              <Ionicons name="receipt" size={13} color="#0d9488" />
              <Text style={styles.invoiceBadgeText}>{item.numeroFactura}</Text>
            </View>
            <Text style={[styles.amountText, { color: colors.vetPrimaryBlue }]}>
              ${item.monto_total_usd}
            </Text>
          </View>
          <StatusBadge status={item.status} />
        </View>
      ),
    },
    {
      key: "pagoBody",
      render: (item) => {
        const resumenMetodos = (item.detalles_pago || [])
          .map((m) => `${m.nombre_metodo} ($${m.monto_usd})`)
          .join(" + ");

        return (
          <View style={styles.bodyDetails}>
            <Text style={[styles.conceptText, { color: colors.textDark }]}>
              {item.concepto} (Cita #{item.id_cita})
            </Text>
            <View style={styles.clientLine}>
              <Ionicons
                name="person-outline"
                size={13}
                color={colors.vetPrimaryBlue}
              />
              <Text style={[styles.clientInfo, { color: colors.textMuted }]}>
                Cliente: {item.cliente} • Mascota: {item.paciente}
              </Text>
            </View>
            <View style={styles.metaFooter}>
              <View
                style={[
                  styles.methodPill,
                  { backgroundColor: isDarkMode ? "#1e293b" : "#f1f5f9" },
                ]}
              >
                <Ionicons
                  name="card-outline"
                  size={12}
                  color={colors.vetSecondaryBlue}
                />
                <Text
                  style={[
                    styles.methodText,
                    { color: colors.vetSecondaryBlue },
                  ]}
                  numberOfLines={1}
                >
                  {resumenMetodos}
                </Text>
              </View>
              <Text style={[styles.dateText, { color: colors.textMuted }]}>
                Bs. {item.monto_total_bs} (BCV: {item.tasa_utilizada})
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
            {t("billing")}
          </Text>
          <Text style={[styles.welcomeSubtitle, { color: colors.textMuted }]}>
            Cobro de citas pendientes, tasa BCV y multipago
          </Text>
        </View>

        {/* Tarjeta de Acceso Rápido para Tasa Dólar BCV */}
        <GlassCard style={styles.bcvCard}>
          <View style={styles.bcvCardLeft}>
            <Ionicons
              name="cash-outline"
              size={22}
              color={colors.vetPrimaryBlue}
            />
            <View>
              <Text style={[styles.bcvTitle, { color: colors.vetDeepBlue }]}>
                Tasa Dólar BCV del Día
              </Text>
              <Text style={[styles.bcvSub, { color: colors.textMuted }]}>
                Actual: Bs. {tasaBcv}
              </Text>
            </View>
          </View>
          <View style={styles.bcvActions}>
            <TextInput
              style={[
                styles.bcvInput,
                {
                  color: colors.textDark,
                  borderColor: colors.borderLight,
                  backgroundColor: isDarkMode ? "#0f172a" : "#ffffff",
                },
              ]}
              value={tasaInput}
              onChangeText={setTasaInput}
              keyboardType="decimal-pad"
              placeholder="52.40"
              placeholderTextColor={colors.textMuted}
            />
            <TouchableOpacity
              style={[
                styles.bcvQuickBtn,
                { backgroundColor: colors.vetPrimaryBlue },
              ]}
              onPress={handleActualizarTasaRapida}
            >
              <Ionicons name="refresh" size={16} color="#fff" />
              <Text style={styles.bcvQuickText}>Actualizar</Text>
            </TouchableOpacity>
          </View>
        </GlassCard>

        <DataTable
          data={pagos}
          columns={columns}
          searchKeys={["cliente", "numeroFactura", "concepto", "paciente"]}
          filterOptions={["Todos", "Pagado"]}
          filterKey="status"
          onDelete={(pago) => dispatch(eliminarPago(pago.id))}
          onAddNew={() => {
            setTasaInput(tasaBcv);
            setModalVisible(true);
          }}
          addNewLabel="Nuevo Pago"
          loading={loading}
          emptyMessage="No se encontraron recibos de pago registrados."
        />
      </ScrollRefresh>

      <PagoModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSavePago}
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
  welcomeSection: { marginBottom: 12, paddingHorizontal: 2 },
  welcomeSubtitle: { fontSize: 13, fontWeight: "600", letterSpacing: 0.2 },
  welcomeTitle: {
    fontSize: 23,
    fontWeight: "800",
    letterSpacing: -0.3,
    marginTop: 2,
  },
  bcvCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 16,
    marginBottom: 14,
    flexWrap: "wrap",
    gap: 10,
  },
  bcvCardLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  bcvTitle: { fontSize: 13, fontWeight: "800" },
  bcvSub: { fontSize: 11, fontWeight: "600" },
  bcvActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  bcvInput: {
    width: 75,
    height: 36,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    fontSize: 13,
    fontWeight: "700",
    backgroundColor: "#fff",
    textAlign: "center",
  },
  bcvQuickBtn: {
    flexDirection: "row",
    alignItems: "center",
    height: 36,
    paddingHorizontal: 10,
    borderRadius: 8,
    gap: 4,
  },
  bcvQuickText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  invoiceBox: { flexDirection: "row", alignItems: "center", gap: 8 },
  invoiceBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  invoiceBadgeText: { fontSize: 11, fontWeight: "800", color: "#0d9488" },
  amountText: { fontSize: 17, fontWeight: "800" },
  bodyDetails: { gap: 4 },
  conceptText: { fontSize: 14, fontWeight: "700" },
  clientLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 2,
  },
  clientInfo: { fontSize: 12 },
  metaFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 6,
    paddingTop: 6,
    flexWrap: "wrap",
    gap: 4,
  },
  methodPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
    maxWidth: "62%",
  },
  methodText: { fontSize: 11, fontWeight: "700" },
  dateText: { fontSize: 11, fontWeight: "600" },
});
