// src/components/CalendarView.jsx
import React, { useState, useMemo } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MotiView, AnimatePresence } from 'moti';
import { useTheme } from '../constants/ThemeContext';
import GlassCard from './GlassCard';
import StatusBadge from './StatusBadge';

export default function CalendarView({
  appointments = [],
  onSelectDate,
  onEditAppointment,
  onDeleteAppointment,
  onAddAppointment,
}) {
  const { colors, isDarkMode } = useTheme();

  // Fecha seleccionada actual (por defecto hoy o la primera cita)
  const [selectedDay, setSelectedDay] = useState(18); // Día de ejemplo del mes actual
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  // Días de la semana simulados para el selector horizontal tipo tira interactiva
  const calendarDays = useMemo(() => {
    return [
      { dayNumber: 15, dayName: 'Sáb', count: 1 },
      { dayNumber: 16, dayName: 'Dom', count: 0 },
      { dayNumber: 17, dayName: 'Lun', count: 3 },
      { dayNumber: 18, dayName: 'Mar', count: 5, isToday: true },
      { dayNumber: 19, dayName: 'Mié', count: 4 },
      { dayNumber: 20, dayName: 'Jue', count: 2 },
      { dayNumber: 21, dayName: 'Vie', count: 6 },
    ];
  }, []);

  const categories = ['Todas', 'Consulta General', 'Cirugía', 'Vacunación', 'Control'];

  // Filtrado de citas para el día y categoría seleccionada
  const currentAppointments = useMemo(() => {
    return appointments.filter((app) => {
      const matchDay = app.dayNumber ? app.dayNumber === selectedDay : true;
      const matchCategory =
        selectedCategory === 'Todas' || app.tipo?.toLowerCase() === selectedCategory.toLowerCase();
      return matchDay && matchCategory;
    });
  }, [appointments, selectedDay, selectedCategory]);

  return (
    <View style={styles.container}>
      {/* 1. Encabezado del Calendario: Mes y Controles */}
      <GlassCard style={styles.calendarHeaderCard}>
        <View style={styles.monthNavRow}>
          <View style={styles.monthTitleBox}>
            <Ionicons name="calendar-outline" size={20} color={colors.vetPrimaryBlue} />
            <Text style={[styles.monthTitle, { color: colors.vetDeepBlue }]}>
              Noviembre 2026
            </Text>
          </View>

          <View style={styles.navArrows}>
            <TouchableOpacity
              style={[
                styles.arrowBtn,
                { backgroundColor: isDarkMode ? '#1e293b' : '#f1f5f9', borderColor: colors.borderLight },
              ]}
              activeOpacity={0.7}
            >
              <Ionicons name="chevron-back" size={18} color={colors.textDark} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.arrowBtn,
                { backgroundColor: isDarkMode ? '#1e293b' : '#f1f5f9', borderColor: colors.borderLight },
              ]}
              activeOpacity={0.7}
            >
              <Ionicons name="chevron-forward" size={18} color={colors.textDark} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Tira interactiva de días */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.daysStrip}
        >
          {calendarDays.map((item) => {
            const isSelected = selectedDay === item.dayNumber;
            return (
              <TouchableOpacity
                key={item.dayNumber}
                onPress={() => setSelectedDay(item.dayNumber)}
                activeOpacity={0.8}
                style={styles.dayItemWrapper}
              >
                <MotiView
                  animate={{
                    scale: isSelected ? 1.05 : 1,
                    backgroundColor: isSelected
                      ? colors.vetPrimaryBlue
                      : isDarkMode
                      ? 'rgba(30, 41, 59, 0.6)'
                      : '#ffffff',
                  }}
                  transition={{ type: 'timing', duration: 200 }}
                  style={[
                    styles.dayPill,
                    {
                      borderColor: isSelected ? colors.vetPrimaryBlue : colors.borderLight,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.dayNameText,
                      { color: isSelected ? '#ffffff' : colors.textMuted },
                    ]}
                  >
                    {item.dayName}
                  </Text>
                  <Text
                    style={[
                      styles.dayNumText,
                      { color: isSelected ? '#ffffff' : colors.textDark },
                    ]}
                  >
                    {item.dayNumber}
                  </Text>

                  {/* Indicador de citas para ese día */}
                  {item.count > 0 && (
                    <View
                      style={[
                        styles.dotIndicator,
                        {
                          backgroundColor: isSelected ? '#ffffff' : colors.vetPrimaryBlue,
                        },
                      ]}
                    />
                  )}
                </MotiView>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </GlassCard>

      {/* 2. Filtros por Tipo de Cita */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesRow}
      >
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              style={[
                styles.categoryChip,
                {
                  backgroundColor: isSelected
                    ? colors.vetPrimaryBlue
                    : isDarkMode
                    ? 'rgba(30, 41, 59, 0.7)'
                    : colors.vetNeutralWhite,
                  borderColor: isSelected ? colors.vetPrimaryBlue : colors.borderLight,
                },
              ]}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.categoryChipText,
                  {
                    color: isSelected ? '#ffffff' : colors.textMuted,
                    fontWeight: isSelected ? '700' : '500',
                  },
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* 3. Encabezado de la Agenda del Día */}
      <View style={styles.agendaHeaderRow}>
        <View>
          <Text style={[styles.agendaTitle, { color: colors.vetDeepBlue }]}>
            Agenda del Día {selectedDay} de Noviembre
          </Text>
          <Text style={[styles.agendaSubtitle, { color: colors.textMuted }]}>
            {currentAppointments.length} citas programadas
          </Text>
        </View>

        {onAddAppointment && (
          <TouchableOpacity
            style={[styles.addApptBtn, { backgroundColor: colors.vetPrimaryBlue }]}
            onPress={onAddAppointment}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={20} color="#ffffff" />
            <Text style={styles.addApptText}>Nueva Cita</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* 4. Lista de Citas Animada con Moti */}
      {currentAppointments.length === 0 ? (
        <GlassCard style={styles.emptyStateCard}>
          <Ionicons name="calendar-clear-outline" size={42} color={colors.textMuted} />
          <Text style={[styles.emptyTitle, { color: colors.vetDeepBlue }]}>
            No hay citas programadas para este día
          </Text>
          <Text style={[styles.emptySubtitle, { color: colors.textMuted }]}>
            Selecciona otra fecha en la tira superior o programa una nueva cita.
          </Text>
        </GlassCard>
      ) : (
        <View style={styles.appointmentsList}>
          <AnimatePresence>
            {currentAppointments.map((app, index) => (
              <MotiView
                key={app.id || index}
                from={{ opacity: 0, translateY: 15 }}
                animate={{ opacity: 1, translateY: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'timing', duration: 280, delay: index * 50 }}
              >
                <GlassCard style={styles.appointmentCard}>
                  {/* Encabezado de la Cita: Hora y Estado */}
                  <View style={styles.apptHeader}>
                    <View
                      style={[
                        styles.timeBadge,
                        {
                          backgroundColor: isDarkMode ? 'rgba(56, 189, 248, 0.15)' : colors.vetPrimaryLight,
                          borderColor: colors.vetPrimaryBlue,
                        },
                      ]}
                    >
                      <Ionicons name="time-outline" size={14} color={colors.vetPrimaryBlue} />
                      <Text style={[styles.timeText, { color: colors.vetPrimaryBlue }]}>
                        {app.hora || '10:00 AM'}
                      </Text>
                    </View>

                    <StatusBadge status={app.estado || 'Confirmada'} />
                  </View>

                  {/* Datos del Paciente y Motivo */}
                  <View style={styles.patientRow}>
                    <View
                      style={[
                        styles.petAvatar,
                        { backgroundColor: isDarkMode ? '#1e293b' : '#f0f4f8' },
                      ]}
                    >
                      <Ionicons
                        name={app.especie?.toLowerCase().includes('felin') ? 'paw' : 'paw-outline'}
                        size={22}
                        color={colors.vetPrimaryBlue}
                      />
                    </View>
                    <View style={{ flex: 1, marginLeft: 12 }}>
                      <Text style={[styles.patientName, { color: colors.textDark }]}>
                        {app.paciente}{' '}
                        <Text style={[styles.speciesText, { color: colors.textMuted }]}>
                          ({app.especie})
                        </Text>
                      </Text>
                      <Text style={[styles.reasonText, { color: colors.vetSecondaryBlue }]}>
                        {app.motivo || app.tipo}
                      </Text>
                      <Text style={[styles.ownerText, { color: colors.textMuted }]}>
                        Propietario: {app.propietario} • Tel: {app.telefono}
                      </Text>
                    </View>
                  </View>

                  {/* Acciones flotantes de la Cita */}
                  <View style={[styles.apptFooter, { borderTopColor: colors.borderLight }]}>
                    <Text style={[styles.doctorBadge, { color: colors.textMuted }]}>
                      Atiende: Dra. Ana María Camacaro
                    </Text>

                    <View style={styles.footerActions}>
                      {onEditAppointment && (
                        <TouchableOpacity
                          style={[
                            styles.actionBtn,
                            { backgroundColor: isDarkMode ? 'rgba(56, 189, 248, 0.18)' : '#e0f2fe' },
                          ]}
                          onPress={() => onEditAppointment(app)}
                          activeOpacity={0.7}
                        >
                          <Ionicons name="pencil" size={16} color={colors.vetPrimaryBlue} />
                        </TouchableOpacity>
                      )}

                      {onDeleteAppointment && (
                        <TouchableOpacity
                          style={[
                            styles.actionBtn,
                            { backgroundColor: isDarkMode ? 'rgba(248, 113, 113, 0.18)' : '#fee2e2' },
                          ]}
                          onPress={() => onDeleteAppointment(app)}
                          activeOpacity={0.7}
                        >
                          <Ionicons name="trash-outline" size={16} color={colors.vetDangerRed} />
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                </GlassCard>
              </MotiView>
            ))}
          </AnimatePresence>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  calendarHeaderCard: {
    padding: 14,
    marginBottom: 14,
    borderRadius: 20,
  },
  monthNavRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  monthTitleBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  monthTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  navArrows: {
    flexDirection: 'row',
    gap: 6,
  },
  arrowBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  daysStrip: {
    flexDirection: 'row',
    gap: 10,
    paddingVertical: 4,
  },
  dayItemWrapper: {
    alignItems: 'center',
  },
  dayPill: {
    width: 50,
    height: 66,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.2,
    paddingVertical: 6,
    elevation: 2,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  dayNameText: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 2,
  },
  dayNumText: {
    fontSize: 17,
    fontWeight: '800',
  },
  dotIndicator: {
    width: 5,
    height: 5,
    borderRadius: 3,
    marginTop: 4,
  },
  categoriesRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
    paddingHorizontal: 2,
  },
  categoryChip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryChipText: {
    fontSize: 12,
  },
  agendaHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 2,
  },
  agendaTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  agendaSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  addApptBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    elevation: 2,
  },
  addApptText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 4,
  },
  appointmentsList: {
    gap: 12,
  },
  appointmentCard: {
    padding: 16,
    marginBottom: 10,
    borderRadius: 18,
  },
  apptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  patientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  petAvatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  patientName: {
    fontSize: 16,
    fontWeight: '800',
  },
  speciesText: {
    fontSize: 13,
    fontWeight: 'normal',
  },
  reasonText: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  ownerText: {
    fontSize: 12,
    marginTop: 3,
  },
  apptFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
  },
  doctorBadge: {
    fontSize: 11,
    fontStyle: 'italic',
  },
  footerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateCard: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    marginTop: 10,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginTop: 10,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
});
