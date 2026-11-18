// src/app/historias.jsx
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

const INITIAL_HISTORIAS = [
  {
    id: '1',
    numeroHistoria: 'HC-2026-001',
    paciente: 'Firulais',
    especie: 'Canino (Golden)',
    propietario: 'Carlos Pérez',
    diagnostico: 'Dermatitis alérgica por picadura de pulga y herida superficial',
    tratamiento: 'Apoquel 16mg c/24h x 14 días + Baños con Clorhexidina',
    fecha: '18 Nov 2026',
    doctor: 'Dra. Ana María Camacaro',
    status: 'Tratamiento',
  },
  {
    id: '2',
    numeroHistoria: 'HC-2026-002',
    paciente: 'Misi',
    especie: 'Felino (Siamés)',
    propietario: 'Carlos Pérez',
    diagnostico: 'Gastroenteritis leve por cambio alimenticio',
    tratamiento: 'Ranitidina vía oral + Probióticos entéricos x 5 días',
    fecha: '15 Nov 2026',
    doctor: 'Dra. Ana María Camacaro',
    status: 'Alta Médica',
  },
  {
    id: '3',
    numeroHistoria: 'HC-2026-003',
    paciente: 'Rocky',
    especie: 'Canino (Bulldog Francés)',
    propietario: 'Mariana Gómez',
    diagnostico: 'Gingivitis en grado 2 y acumulación de sarro',
    tratamiento: 'Profilaxis ultrasónica + Enrofloxacina oral',
    fecha: '10 Nov 2026',
    doctor: 'Dra. Ana María Camacaro',
    status: 'Activa',
  },
  {
    id: '4',
    numeroHistoria: 'HC-2026-004',
    paciente: 'Thor',
    especie: 'Canino (Rottweiler)',
    propietario: 'José Gregorio Martínez',
    diagnostico: 'Displasia de cadera inicial - Manejo de dolor',
    tratamiento: 'Condroprotectores + Meloxicam 5mg condicionado al dolor',
    fecha: '05 Nov 2026',
    doctor: 'Dra. Ana María Camacaro',
    status: 'Tratamiento',
  },
];

export default function HistoriasScreen() {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();

  const [historias, setHistorias] = useState(INITIAL_HISTORIAS);
  const [modalVisible, setModalVisible] = useState(false);
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [editingHistoria, setEditingHistoria] = useState(null);
  const [tableLoading, setTableLoading] = useState(false);

  const { refreshing, onRefresh } = useRefresh(async () => {
    setTableLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setTableLoading(false);
  });

  const handleEdit = (hc) => {
    setEditingHistoria({
      id: hc.id,
      nombre: hc.paciente,
      apellido: hc.diagnostico,
      telefono: hc.numeroHistoria,
      correo: hc.propietario,
      direccion: hc.tratamiento,
    });
    setModalVisible(true);
  };

  const handleDelete = (hc) => {
    setHistorias((prev) => prev.filter((item) => item.id !== hc.id));
  };

  const handleSaveHistoria = (formData) => {
    if (editingHistoria) {
      setHistorias((prev) =>
        prev.map((item) =>
          item.id === editingHistoria.id
            ? { ...item, paciente: formData.nombre, diagnostico: formData.apellido, tratamiento: formData.direccion }
            : item
        )
      );
    } else {
      setHistorias((prev) => [
        {
          id: Date.now().toString(),
          numeroHistoria: `HC-2026-00${prev.length + 1}`,
          paciente: formData.nombre,
          especie: 'Canino',
          propietario: formData.correo || 'Propietario',
          diagnostico: formData.apellido || 'Evaluación médica general',
          tratamiento: formData.direccion || 'Reposo y observación clínica',
          fecha: 'Hoy',
          doctor: 'Dra. Ana María Camacaro',
          status: 'Activa',
        },
        ...prev,
      ]);
    }
  };

  const columns = [
    {
      key: 'historiaHeader',
      render: (item) => (
        <View style={styles.headerRow}>
          <View style={[styles.hcCodeBadge, { backgroundColor: isDarkMode ? '#1e293b' : colors.vetPrimaryLight }]}>
            <Ionicons name="document-text" size={14} color={colors.vetPrimaryBlue} />
            <Text style={[styles.hcCodeText, { color: colors.vetPrimaryBlue }]}>
              {item.numeroHistoria}
            </Text>
          </View>
          <StatusBadge status={item.status} />
        </View>
      ),
    },
    {
      key: 'bodyContent',
      render: (item) => (
        <View style={styles.hcBody}>
          <Text style={[styles.patientTitle, { color: colors.textDark }]}>
            {item.paciente}{' '}
            <Text style={[styles.speciesSubtitle, { color: colors.textMuted }]}>
              ({item.especie}) • Tutor: {item.propietario}
            </Text>
          </Text>

          <View style={styles.sectionBlock}>
            <Text style={[styles.subLabel, { color: colors.vetSecondaryBlue }]}>
              Diagnóstico:
            </Text>
            <Text style={[styles.descText, { color: colors.textDark }]}>
              {item.diagnostico}
            </Text>
          </View>

          <View style={styles.sectionBlock}>
            <Text style={[styles.subLabel, { color: colors.vetSecondaryBlue }]}>
              Tratamiento Prescrito:
            </Text>
            <Text style={[styles.descText, { color: colors.textMuted }]}>
              {item.tratamiento}
            </Text>
          </View>

          <View style={styles.footerLine}>
            <Text style={[styles.dateText, { color: colors.textMuted }]}>
              🕒 Última atención: {item.fecha}
            </Text>
            <Text style={[styles.doctorText, { color: colors.vetPrimaryBlue }]}>
              {item.doctor}
            </Text>
          </View>
        </View>
      ),
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.vetLightBg }]}>
      {/* 1. Header Superior idéntico al Dashboard: Hamburguesa + Ayuda/Notificaciones */}
      <View style={styles.headerContainer}>
        <DashboardHeader onOpenMenu={() => setMenuModalVisible(true)} />
      </View>

      <ScrollRefresh refreshing={refreshing} onRefresh={onRefresh} contentContainerStyle={styles.scrollContent}>
        {/* 2. Título de la sección en el cuerpo */}
        <View style={styles.welcomeSection}>
          <Text style={[styles.welcomeTitle, { color: colors.vetDeepBlue }]}>
            {t('medicalRecords')}
          </Text>
          <Text style={[styles.welcomeSubtitle, { color: colors.textMuted }]}>
            Expedientes médicos, diagnósticos y tratamientos
          </Text>
        </View>

        {/* 3. DataTable de Historias Clínicas */}
        <DataTable
          data={historias}
          columns={columns}
          searchKeys={['paciente', 'numeroHistoria', 'diagnostico', 'tratamiento', 'propietario']}
          filterOptions={['Todos', 'Activa', 'Tratamiento', 'Alta Médica']}
          filterKey="status"
          onEdit={handleEdit}
          onDelete={handleDelete}
          onAddNew={() => {
            setEditingHistoria(null);
            setModalVisible(true);
          }}
          addNewLabel="Nueva Historia"
          loading={tableLoading}
          emptyMessage="No se encontraron expedientes médicos con ese criterio."
        />
      </ScrollRefresh>

      {/* Modal de Registro */}
      <RegisterModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSaveHistoria}
        moduleContext={t('medicalRecords')}
        initialData={editingHistoria}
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
  hcCodeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  hcCodeText: {
    fontSize: 12,
    fontWeight: '800',
  },
  hcBody: {
    gap: 6,
  },
  patientTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  speciesSubtitle: {
    fontSize: 12,
    fontWeight: 'normal',
  },
  sectionBlock: {
    marginTop: 4,
  },
  subLabel: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  descText: {
    fontSize: 13,
    lineHeight: 18,
  },
  footerLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
  },
  dateText: {
    fontSize: 11,
  },
  doctorText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
