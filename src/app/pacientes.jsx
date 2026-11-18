// src/app/pacientes.jsx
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

const INITIAL_PACIENTES = [
  {
    id: '1',
    nombre: 'Firulais',
    especie: 'Canino',
    raza: 'Golden Retriever',
    edad: '3 años',
    sexo: 'Macho',
    propietario: 'Carlos Pérez',
    telefono: '0414-5551234',
    microchip: 'CHIP-9820-A1',
    status: 'Tratamiento',
    peso: '28.5 kg',
  },
  {
    id: '2',
    nombre: 'Misi',
    especie: 'Felino',
    raza: 'Siamés',
    edad: '2 años',
    sexo: 'Hembra',
    propietario: 'Carlos Pérez',
    telefono: '0414-5551234',
    microchip: 'CHIP-4412-B9',
    status: 'Sano',
    peso: '4.2 kg',
  },
  {
    id: '3',
    nombre: 'Rocky',
    especie: 'Canino',
    raza: 'Bulldog Francés',
    edad: '4 años',
    sexo: 'Macho',
    propietario: 'Mariana Gómez',
    telefono: '0424-8889911',
    microchip: 'CHIP-1109-C3',
    status: 'Vacunado',
    peso: '12.1 kg',
  },
  {
    id: '4',
    nombre: 'Pelusa',
    especie: 'Felino',
    raza: 'Persa Blanco',
    edad: '1 año',
    sexo: 'Hembra',
    propietario: 'Beatriz Campos',
    telefono: '0416-7788990',
    microchip: 'CHIP-7733-D4',
    status: 'Tratamiento',
    peso: '3.8 kg',
  },
  {
    id: '5',
    nombre: 'Thor',
    especie: 'Canino',
    raza: 'Rottweiler',
    edad: '5 años',
    sexo: 'Macho',
    propietario: 'José Gregorio Martínez',
    telefono: '0414-9988776',
    microchip: 'CHIP-5541-E2',
    status: 'Sano',
    peso: '45.0 kg',
  },
];

export default function PacientesScreen() {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();

  const [pacientes, setPacientes] = useState(INITIAL_PACIENTES);
  const [modalVisible, setModalVisible] = useState(false);
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [loading, setLoading] = useState(false);

  const { refreshing, onRefresh } = useRefresh(async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
  });

  const handleEdit = (pet) => {
    setEditingPatient({
      id: pet.id,
      nombre: pet.nombre,
      apellido: pet.raza, // Mapeamos para el modal reutilizable
      telefono: pet.telefono,
      correo: pet.propietario,
      direccion: `Microchip: ${pet.microchip} | Peso: ${pet.peso}`,
    });
    setModalVisible(true);
  };

  const handleDelete = (pet) => {
    setPacientes((prev) => prev.filter((p) => p.id !== pet.id));
  };

  const handleSavePatient = (formData) => {
    if (editingPatient) {
      setPacientes((prev) =>
        prev.map((p) =>
          p.id === editingPatient.id
            ? { ...p, nombre: formData.nombre, raza: formData.apellido, telefono: formData.telefono }
            : p
        )
      );
    } else {
      setPacientes((prev) => [
        {
          id: Date.now().toString(),
          nombre: formData.nombre,
          especie: 'Canino',
          raza: formData.apellido || 'Mestizo',
          edad: '1 año',
          sexo: 'Macho',
          propietario: formData.correo || 'Tutor Registrado',
          telefono: formData.telefono,
          microchip: `CHIP-${Math.floor(1000 + Math.random() * 9000)}-X`,
          status: 'Sano',
          peso: '10.0 kg',
        },
        ...prev,
      ]);
    }
  };

  const columns = [
    {
      key: 'pacienteHeader',
      render: (item) => (
        <View style={styles.petHeaderRow}>
          <View
            style={[
              styles.petIconBox,
              {
                backgroundColor:
                  item.especie === 'Felino'
                    ? isDarkMode
                      ? '#4c1d95'
                      : '#f3e8ff'
                    : isDarkMode
                    ? '#0c4a6e'
                    : colors.vetPrimaryLight,
              },
            ]}
          >
            <Ionicons
              name={item.especie === 'Felino' ? 'paw' : 'paw-outline'}
              size={22}
              color={item.especie === 'Felino' ? '#a855f7' : colors.vetPrimaryBlue}
            />
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.nameBadgeRow}>
              <Text style={[styles.petName, { color: colors.textDark }]}>
                {item.nombre}
              </Text>
              <StatusBadge status={item.status} />
            </View>
            <Text style={[styles.petDetails, { color: colors.vetSecondaryBlue }]}>
              {item.especie} • {item.raza} • {item.sexo} • {item.edad}
            </Text>
          </View>
        </View>
      ),
    },
    {
      key: 'ownerDetails',
      render: (item) => (
        <View style={styles.detailsBox}>
          <View style={styles.line}>
            <Ionicons name="person-outline" size={13} color={colors.vetPrimaryBlue} />
            <Text style={[styles.detailText, { color: colors.textDark }]}>
              Tutor: {item.propietario} ({item.telefono})
            </Text>
          </View>
          <View style={styles.line}>
            <Ionicons name="barcode-outline" size={13} color={colors.vetPrimaryBlue} />
            <Text style={[styles.detailText, { color: colors.textMuted }]}>
              {item.microchip} • Peso Clínico: {item.peso}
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
            {t('patients')}
          </Text>
          <Text style={[styles.welcomeSubtitle, { color: colors.textMuted }]}>
            Registro de mascotas, razas y chips
          </Text>
        </View>

        {/* 3. DataTable de Pacientes */}
        <DataTable
          data={pacientes}
          columns={columns}
          searchKeys={['nombre', 'especie', 'raza', 'propietario', 'microchip']}
          filterOptions={['Todos', 'Canino', 'Felino', 'Tratamiento', 'Sano']}
          filterKey="especie"
          onEdit={handleEdit}
          onDelete={handleDelete}
          onAddNew={() => {
            setEditingPatient(null);
            setModalVisible(true);
          }}
          addNewLabel="Nuevo Paciente"
          loading={loading}
          emptyMessage="No se encontraron mascotas registradas con ese criterio."
        />
      </ScrollRefresh>

      {/* Modal de Registro */}
      <RegisterModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSavePatient}
        moduleContext={t('patients')}
        initialData={editingPatient}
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
  petHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  petIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nameBadgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  petName: {
    fontSize: 16,
    fontWeight: '800',
  },
  petDetails: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 3,
  },
  detailsBox: {
    gap: 4,
    marginTop: 2,
  },
  line: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 12,
  },
});