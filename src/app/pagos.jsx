// src/app/pagos.jsx
import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../constants/ThemeContext';
import { useLanguage } from '../constants/LanguageContext';
import { useRefresh } from '../hooks/useRefresh';
import DashboardHeader from '../components/DashboardHeader';
import MenuModulosModal from '../components/MenuModulosModal';
import ScrollRefresh from '../components/ScrollRefresh';
import DataTable from '../components/DataTable';
import RegisterModal from '../components/RegisterModal';
import StatusBadge from '../components/StatusBadge';

const INITIAL_PAGOS = [
  {
    id: '1',
    numeroFactura: 'FAC-2026-104',
    cliente: 'Carlos Pérez',
    paciente: 'Firulais',
    concepto: 'Cirugía menor + Medicación post-operatoria',
    montoUsd: '$120.00',
    montoBs: 'Bs. 4,320.00',
    metodo: 'Zelle',
    fecha: '18 Nov 2026',
    status: 'Pagado',
  },
  {
    id: '2',
    numeroFactura: 'FAC-2026-105',
    cliente: 'Mariana Gómez',
    paciente: 'Rocky',
    concepto: 'Consulta General + Profilaxis dental',
    montoUsd: '$45.00',
    montoBs: 'Bs. 1,620.00',
    metodo: 'Pago Móvil',
    fecha: '18 Nov 2026',
    status: 'Pagado',
  },
  {
    id: '3',
    numeroFactura: 'FAC-2026-106',
    cliente: 'Beatriz Campos',
    paciente: 'Pelusa',
    concepto: 'Tratamiento dermatológico y examen de laboratorio',
    montoUsd: '$35.00',
    montoBs: 'Bs. 1,260.00',
    metodo: 'Efectivo USD',
    fecha: '17 Nov 2026',
    status: 'Pendiente',
  },
  {
    id: '4',
    numeroFactura: 'FAC-2026-107',
    cliente: 'José Gregorio Martínez',
    paciente: 'Thor',
    concepto: 'Evaluación ortopédica + Rayos X',
    montoUsd: '$60.00',
    montoBs: 'Bs. 2,160.00',
    metodo: 'Punto de Venta / Tarjeta',
    fecha: '16 Nov 2026',
    status: 'Pagado',
  },
  {
    id: '5',
    numeroFactura: 'FAC-2026-108',
    cliente: 'Alejandro Hernández',
    paciente: 'Luna',
    concepto: 'Vacunación Séxtuple y Desparasitación',
    montoUsd: '$25.00',
    montoBs: 'Bs. 900.00',
    metodo: 'Pago Móvil',
    fecha: '15 Nov 2026',
    status: 'Pendiente',
  },
];

export default function PagosScreen() {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();

  const [pagos, setPagos] = useState(INITIAL_PAGOS);
  const [modalVisible, setModalVisible] = useState(false);
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [editingPago, setEditingPago] = useState(null);
  const [loading, setLoading] = useState(false);

  const { refreshing, onRefresh } = useRefresh(async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
  });

  const handleEdit = (pago) => {
    setEditingPago({
      id: pago.id,
      nombre: pago.cliente,
      apellido: pago.concepto,
      telefono: pago.montoUsd,
      correo: pago.metodo,
      direccion: `Factura: ${pago.numeroFactura} | Mascota: ${pago.paciente}`,
    });
    setModalVisible(true);
  };

  const handleDelete = (pago) => {
    setPagos((prev) => prev.filter((item) => item.id !== pago.id));
  };

  const handleSavePago = (formData) => {
    if (editingPago) {
      setPagos((prev) =>
        prev.map((item) =>
          item.id === editingPago.id
            ? { ...item, cliente: formData.nombre, concepto: formData.apellido, montoUsd: formData.telefono }
            : item
        )
      );
    } else {
      setPagos((prev) => [
        {
          id: Date.now().toString(),
          numeroFactura: `FAC-2026-10${prev.length + 1}`,
          cliente: formData.nombre,
          paciente: 'Paciente General',
          concepto: formData.apellido || 'Servicios Veterinarios',
          montoUsd: formData.telefono.startsWith('$') ? formData.telefono : `$${formData.telefono}`,
          montoBs: 'Bs. Calculado',
          metodo: formData.correo || 'Efectivo USD',
          fecha: 'Hoy',
          status: 'Pagado',
        },
        ...prev,
      ]);
    }
  };

  const columns = [
    {
      key: 'pagoHeader',
      render: (item) => (
        <View style={styles.headerRow}>
          <View style={styles.invoiceBox}>
            <View style={[styles.invoiceBadge, { backgroundColor: isDarkMode ? '#134e4a' : '#ccfbf1' }]}>
              <Ionicons name="receipt" size={13} color="#0d9488" />
              <Text style={styles.invoiceBadgeText}>{item.numeroFactura}</Text>
            </View>
            <Text style={[styles.amountText, { color: colors.vetPrimaryBlue }]}>
              {item.montoUsd}
            </Text>
          </View>
          <StatusBadge status={item.status} />
        </View>
      ),
    },
    {
      key: 'pagoBody',
      render: (item) => (
        <View style={styles.bodyDetails}>
          <Text style={[styles.conceptText, { color: colors.textDark }]}>
            {item.concepto}
          </Text>
          <View style={styles.clientLine}>
            <Ionicons name="person-outline" size={13} color={colors.vetPrimaryBlue} />
            <Text style={[styles.clientInfo, { color: colors.textMuted }]}>
              Cliente: {item.cliente} • Mascota: {item.paciente}
            </Text>
          </View>
          <View style={styles.metaFooter}>
            <View style={[styles.methodPill, { backgroundColor: isDarkMode ? '#1e293b' : '#f1f5f9' }]}>
              <Ionicons name="card-outline" size={12} color={colors.vetSecondaryBlue} />
              <Text style={[styles.methodText, { color: colors.vetSecondaryBlue }]}>
                {item.metodo}
              </Text>
            </View>
            <Text style={[styles.dateText, { color: colors.textMuted }]}>
              {item.fecha} ({item.montoBs})
            </Text>
          </View>
        </View>
      ),
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.vetLightBg }]}>
      {/* 1. Header Superior unificado con Hamburguesa */}
      <View style={styles.headerContainer}>
        <DashboardHeader onOpenMenu={() => setMenuModalVisible(true)} />
      </View>

      <ScrollRefresh refreshing={refreshing} onRefresh={onRefresh} contentContainerStyle={styles.scrollContent}>
        {/* 2. Título de la sección en el cuerpo */}
        <View style={styles.welcomeSection}>
          <Text style={[styles.welcomeTitle, { color: colors.vetDeepBlue }]}>
            {t('billing')}
          </Text>
          <Text style={[styles.welcomeSubtitle, { color: colors.textMuted }]}>
            Registro de cobros, facturas en USD y Bs.
          </Text>
        </View>

        {/* 3. DataTable de Pagos */}
        <DataTable
          data={pagos}
          columns={columns}
          searchKeys={['cliente', 'numeroFactura', 'concepto', 'metodo', 'paciente']}
          filterOptions={['Todos', 'Pagado', 'Pendiente']}
          filterKey="status"
          onEdit={handleEdit}
          onDelete={handleDelete}
          onAddNew={() => {
            setEditingPago(null);
            setModalVisible(true);
          }}
          addNewLabel="Nuevo Pago"
          loading={loading}
          emptyMessage="No se encontraron recibos de pago con ese criterio."
        />
      </ScrollRefresh>

      {/* Modal de Registro */}
      <RegisterModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSavePago}
        moduleContext={t('billing')}
        initialData={editingPago}
      />

      {/* Modal Desplegable del Menú Hamburguesa */}
      <MenuModulosModal
        visible={menuModalVisible}
        onClose={() => setMenuModalVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 40,
  },
  welcomeSection: {
    marginBottom: 16,
    paddingHorizontal: 2,
  },
  welcomeSubtitle: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  welcomeTitle: {
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: -0.3,
    marginTop: 2,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  invoiceBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  invoiceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  invoiceBadgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#0d9488',
  },
  amountText: {
    fontSize: 17,
    fontWeight: '800',
  },
  bodyDetails: {
    gap: 4,
  },
  conceptText: {
    fontSize: 14,
    fontWeight: '700',
  },
  clientLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  clientInfo: {
    fontSize: 12,
  },
  metaFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
    paddingTop: 6,
  },
  methodPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  methodText: {
    fontSize: 11,
    fontWeight: '700',
  },
  dateText: {
    fontSize: 11,
  },
});