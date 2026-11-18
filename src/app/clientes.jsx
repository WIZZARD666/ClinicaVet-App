// src/app/clientes.jsx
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

// Datos de prueba simulados para la clínica
const INITIAL_CLIENTES = [
  {
    id: '1',
    nombre: 'Carlos',
    apellido: 'Pérez Silva',
    telefono: '0414-5551234',
    correo: 'carlos.perez@gmail.com',
    direccion: 'Urb. Los Leones, Calle 3, Qta. Bella Vista',
    mascotas: 'Firulais (Golden), Misi (Gato)',
    status: 'Activo',
  },
  {
    id: '2',
    nombre: 'Mariana',
    apellido: 'Gómez Rivas',
    telefono: '0424-8889911',
    correo: 'mariana.vet@outlook.com',
    direccion: 'Av. Las Palmas, Torre Residencial B, Apto 5-A',
    mascotas: 'Rocky (Bulldog Francés)',
    status: 'Activo',
  },
  {
    id: '3',
    nombre: 'Alejandro',
    apellido: 'Hernández Vera',
    telefono: '0412-3344556',
    correo: 'ale.hernandez@hotmail.com',
    direccion: 'Carrera 19 entre Calles 10 y 11, Casa #10-42',
    mascotas: 'Luna (Pastor Alemán)',
    status: 'Inactivo',
  },
  {
    id: '4',
    nombre: 'Beatriz',
    apellido: 'Campos Duarte',
    telefono: '0416-7788990',
    correo: 'bcampos@empresa.com',
    direccion: 'Conjunto Residencial El Trébol, Villa 12',
    mascotas: 'Pelusa (Gato Persa)',
    status: 'Activo',
  },
  {
    id: '5',
    nombre: 'José Gregorio',
    apellido: 'Martínez Mora',
    telefono: '0414-9988776',
    correo: 'jgregorio.martinez@gmail.com',
    direccion: 'Av. Venezuela con Av. Bracamonte, Edif. Centro',
    mascotas: 'Thor (Rottweiler)',
    status: 'Activo',
  },
];

export default function ClientesScreen() {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();

  const [clientes, setClientes] = useState(INITIAL_CLIENTES);
  const [modalVisible, setModalVisible] = useState(false);
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [tableLoading, setTableLoading] = useState(false);

  // Pull-to-refresh
  const { refreshing, onRefresh } = useRefresh(async () => {
    setTableLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setTableLoading(false);
  });

  const handleOpenAddModal = () => {
    setEditingClient(null);
    setModalVisible(true);
  };

  const handleEdit = (client) => {
    setEditingClient(client);
    setModalVisible(true);
  };

  const handleDelete = (client) => {
    setClientes((prev) => prev.filter((item) => item.id !== client.id));
  };

  const handleSaveClient = (clientData) => {
    if (editingClient) {
      setClientes((prev) =>
        prev.map((c) => (c.id === editingClient.id ? { ...c, ...clientData } : c))
      );
    } else {
      setClientes((prev) => [
        {
          ...clientData,
          status: 'Activo',
          mascotas: 'Sin mascota asignada',
        },
        ...prev,
      ]);
    }
  };

  // Definición de columnas de la tabla para Clientes
  const columns = [
    {
      key: 'nombreCompleto',
      render: (item) => (
        <View style={styles.clientMainRow}>
          <View style={[styles.avatarBox, { backgroundColor: isDarkMode ? '#1e3a8a' : colors.vetPrimaryLight }]}>
            <Text style={[styles.avatarText, { color: colors.vetPrimaryBlue }]}>
              {item.nombre.charAt(0)}{item.apellido.charAt(0)}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.nameStatusRow}>
              <Text style={[styles.clientName, { color: colors.textDark }]}>
                {item.nombre} {item.apellido}
              </Text>
              <StatusBadge status={item.status} />
            </View>
            <Text style={[styles.petInfo, { color: colors.vetSecondaryBlue }]}>
              🐾 Mascotas: {item.mascotas}
            </Text>
          </View>
        </View>
      ),
    },
    {
      key: 'contactInfo',
      render: (item) => (
        <View style={styles.contactDetails}>
          <View style={styles.infoLine}>
            <Ionicons name="call-outline" size={13} color={colors.vetPrimaryBlue} />
            <Text style={[styles.contactText, { color: colors.textDark }]}>
              {item.telefono}
            </Text>
          </View>
          <View style={styles.infoLine}>
            <Ionicons name="mail-outline" size={13} color={colors.vetPrimaryBlue} />
            <Text style={[styles.contactText, { color: colors.textMuted }]}>
              {item.correo}
            </Text>
          </View>
          <View style={styles.infoLine}>
            <Ionicons name="location-outline" size={13} color={colors.vetPrimaryBlue} />
            <Text style={[styles.contactText, { color: colors.textMuted }]} numberOfLines={1}>
              {item.direccion}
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
        {/* 2. Título de la sección en el cuerpo (igual que en el inicio) */}
        <View style={styles.welcomeSection}>
          <Text style={[styles.welcomeTitle, { color: colors.vetDeepBlue }]}>
            {t('clients')}
          </Text>
          <Text style={[styles.welcomeSubtitle, { color: colors.textMuted }]}>
            Gestion de clientes
          </Text>
        </View>

        {/* 3. Tabla Personalizada con Búsqueda, Filtros y Acciones */}
        <DataTable
          data={clientes}
          columns={columns}
          searchKeys={['nombre', 'apellido', 'telefono', 'correo', 'direccion']}
          filterOptions={['Todos', 'Activo', 'Inactivo']}
          filterKey="status"
          onEdit={handleEdit}
          onDelete={handleDelete}
          onAddNew={handleOpenAddModal}
          addNewLabel={t('newRegister')}
          loading={tableLoading}
          emptyMessage="No se encontraron clientes registrados con ese criterio."
        />
      </ScrollRefresh>

      {/* Modal de Registro */}
      <RegisterModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSaveClient}
        moduleContext={t('clients')}
        initialData={editingClient}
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
    paddingBottom: 95,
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
  clientMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  avatarBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 15,
    fontWeight: '800',
  },
  nameStatusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clientName: {
    fontSize: 16,
    fontWeight: '800',
  },
  petInfo: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 3,
  },
  contactDetails: {
    gap: 4,
    marginTop: 4,
  },
  infoLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  contactText: {
    fontSize: 12,
  },
});