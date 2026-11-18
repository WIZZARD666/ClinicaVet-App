// src/app/citas.jsx
import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, Alert } from 'react-native';
import { useTheme } from '../constants/ThemeContext';
import { useLanguage } from '../constants/LanguageContext';
import { useRefresh } from '../hooks/useRefresh';
import DashboardHeader from '../components/DashboardHeader';
import MenuModulosModal from '../components/MenuModulosModal';
import ScrollRefresh from '../components/ScrollRefresh';
import CalendarView from '../components/CalendarView';
import RegisterModal from '../components/RegisterModal';

const INITIAL_APPOINTMENTS = [
  {
    id: '1',
    dayNumber: 18,
    hora: '10:30 AM',
    paciente: 'Firulais',
    especie: 'Canino - Golden Retriever',
    tipo: 'Consulta General',
    motivo: 'Control Post-Quirúrgico y retiro de puntos',
    propietario: 'Carlos Pérez',
    telefono: '0414-5551234',
    estado: 'Confirmada',
  },
  {
    id: '2',
    dayNumber: 18,
    hora: '11:45 AM',
    paciente: 'Misi',
    especie: 'Felino - Siamés',
    tipo: 'Vacunación',
    motivo: 'Refuerzo Anual Triple Felina y Rabia',
    propietario: 'Carlos Pérez',
    telefono: '0414-5551234',
    estado: 'En Espera',
  },
  {
    id: '3',
    dayNumber: 18,
    hora: '02:00 PM',
    paciente: 'Rocky',
    especie: 'Canino - Bulldog Francés',
    tipo: 'Control',
    motivo: 'Evaluación Respiratoria y Profilaxis Dental',
    propietario: 'Mariana Gómez',
    telefono: '0424-8889911',
    estado: 'Confirmada',
  },
  {
    id: '4',
    dayNumber: 18,
    hora: '03:30 PM',
    paciente: 'Pelusa',
    especie: 'Felino - Persa',
    tipo: 'Consulta General',
    motivo: 'Tratamiento Dermatológico y Alergias',
    propietario: 'Beatriz Campos',
    telefono: '0416-7788990',
    estado: 'Confirmada',
  },
  {
    id: '5',
    dayNumber: 18,
    hora: '04:45 PM',
    paciente: 'Thor',
    especie: 'Canino - Rottweiler',
    tipo: 'Cirugía',
    motivo: 'Intervención de Tejidos Blandos',
    propietario: 'José Gregorio Martínez',
    telefono: '0414-9988776',
    estado: 'Confirmada',
  },
  {
    id: '6',
    dayNumber: 19,
    hora: '09:00 AM',
    paciente: 'Luna',
    especie: 'Canino - Pastor Alemán',
    tipo: 'Vacunación',
    motivo: 'Vacunación Séxtuple Canina',
    propietario: 'Alejandro Hernández',
    telefono: '0412-3344556',
    estado: 'Confirmada',
  },
];

export default function CitasScreen() {
  const { colors } = useTheme();
  const { t } = useLanguage();

  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [modalVisible, setModalVisible] = useState(false);
  const [menuModalVisible, setMenuModalVisible] = useState(false);
  const [editingAppt, setEditingAppt] = useState(null);

  const { refreshing, onRefresh } = useRefresh(async () => {
    await new Promise((resolve) => setTimeout(resolve, 800));
  });

  const handleEdit = (appt) => {
    setEditingAppt({
      id: appt.id,
      nombre: appt.paciente,
      apellido: appt.motivo,
      telefono: appt.telefono,
      correo: appt.propietario,
      direccion: `Horario: ${appt.hora} | Tipo: ${appt.tipo}`,
    });
    setModalVisible(true);
  };

  const handleDelete = (appt) => {
    Alert.alert(
      'Cancelar Cita',
      `¿Desea cancelar la cita de ${appt.paciente} a las ${appt.hora}?`,
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Sí, Cancelar',
          style: 'destructive',
          onPress: () => {
            setAppointments((prev) => prev.filter((item) => item.id !== appt.id));
          },
        },
      ]
    );
  };

  const handleSaveAppointment = (formData) => {
    if (editingAppt) {
      setAppointments((prev) =>
        prev.map((a) =>
          a.id === editingAppt.id
            ? { ...a, paciente: formData.nombre, motivo: formData.apellido, telefono: formData.telefono }
            : a
        )
      );
    } else {
      setAppointments((prev) => [
        {
          id: Date.now().toString(),
          dayNumber: 18,
          hora: '01:00 PM',
          paciente: formData.nombre,
          especie: 'Canino',
          tipo: 'Consulta General',
          motivo: formData.apellido || 'Chequeo General',
          propietario: formData.correo || 'Propietario',
          telefono: formData.telefono,
          estado: 'Confirmada',
        },
        ...prev,
      ]);
    }
  };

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
            {t('appointments')}
          </Text>
          <Text style={[styles.welcomeSubtitle, { color: colors.textMuted }]}>
            Calendario médico interactivo y turnos
          </Text>
        </View>

        {/* 3. Componente de Calendario */}
        <CalendarView
          appointments={appointments}
          onEditAppointment={handleEdit}
          onDeleteAppointment={handleDelete}
          onAddAppointment={() => {
            setEditingAppt(null);
            setModalVisible(true);
          }}
        />
      </ScrollRefresh>

      {/* Modal de Agendamiento */}
      <RegisterModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleSaveAppointment}
        moduleContext={t('appointments')}
        initialData={editingAppt}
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
});