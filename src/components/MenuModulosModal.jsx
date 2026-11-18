// src/components/MenuModulosModal.jsx
import React from 'react';
import { StyleSheet, Text, View, Modal, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { MotiView } from 'moti';
import { useTheme } from '../constants/ThemeContext';
import { useLanguage } from '../constants/LanguageContext';
import GlassCard from './GlassCard';

export default function MenuModulosModal({ visible, onClose, onSelectModule }) {
  const router = useRouter();
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();

  const modulos = [
    {
      id: 'dashboard',
      route: '/tabs/dashboard',
      title: t('home') || 'Inicio (Dashboard)',
      desc: 'Panel general y métricas de la clínica',
      icon: 'home',
      color: colors.vetPrimaryBlue,
      bg: isDarkMode ? '#0369a1' : colors.vetPrimaryLight,
      isMain: true,
    },
    {
      id: 'clientes',
      route: '/clientes', // <-- Con / porque el archivo está dentro de esa carpeta
      title: t('clients'),
      desc: 'Gestión de tutores y propietarios',
      icon: 'people',
      color: '#0284c7',
      bg: isDarkMode ? '#0c4a6e' : '#e0f2fe',
    },
    {
      id: 'pacientes',
      route: '/pacientes', // <-- Con /
      title: t('patients'),
      desc: 'Caninos, felinos y especies menores',
      icon: 'paw',
      color: '#16a34a',
      bg: isDarkMode ? '#064e3b' : '#dcfce7',
    },
    {
      id: 'citas',
      route: '/citas', // <-- Con /
      title: t('appointments'),
      desc: 'Calendario y turnos médicos',
      icon: 'calendar',
      color: '#9333ea',
      bg: isDarkMode ? '#581c87' : '#f3e8ff',
    },
    {
      id: 'historias',
      route: '/historias', // <-- Con /
      title: t('medicalRecords'),
      desc: 'Diagnósticos, tratamientos y recetas',
      icon: 'document-text',
      color: '#ea580c',
      bg: isDarkMode ? '#7c2d12' : '#ffedd5',
    },
    {
      id: 'pagos',
      route: '/pagos', // <-- Con /
      title: t('billing'),
      desc: 'Facturas, cobros en USD y Bs.',
      icon: 'cash',
      color: '#0d9488',
      bg: isDarkMode ? '#134e4a' : '#ccfbf1',
    },
    {
      id: 'ajustes',
      route: '/tabs/ajustes',
      title: t('settings') || 'Ajustes',
      desc: 'Idioma, modo oscuro y preferencias',
      icon: 'settings',
      color: colors.textMuted,
      bg: isDarkMode ? '#334155' : '#f1f5f9',
      isMain: true,
    },
  ];

  const handleNavigate = (item) => {
    onClose();
    if (onSelectModule) {
      onSelectModule(item.title);
    }
    router.push(item.route);
  };

  return (
    <Modal transparent={true} visible={visible} animationType="fade" onRequestClose={onClose}>
      <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={onClose}>
        <TouchableWithoutFeedback>
          <MotiView
            from={{ opacity: 0, translateY: 30 }}
            animate={{ opacity: 1, translateY: 0 }}
            exit={{ opacity: 0, translateY: 30 }}
            transition={{ type: 'timing', duration: 240 }}
            style={styles.modalContent}
          >
            <GlassCard style={styles.menuContainer}>
              <View style={[styles.menuHeader, { borderBottomColor: colors.borderLight }]}>
                <View>
                  <Text style={[styles.menuTitle, { color: colors.vetDeepBlue }]}>
                    {t('selectModule')}
                  </Text>
                  <Text style={[styles.menuSubtitle, { color: colors.textMuted }]}>
                    Clínica Veterinaria Camacaro
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={onClose}
                  style={styles.closeBtn}
                  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                >
                  <Ionicons name="close-circle" size={26} color={colors.vetPrimaryBlue} />
                </TouchableOpacity>
              </View>

              <View style={styles.optionsList}>
                {modulos.map((item, index) => (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.optionRow,
                      {
                        backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.5)' : 'rgba(255, 255, 255, 0.6)',
                        borderColor: colors.borderLight,
                      },
                    ]}
                    onPress={() => handleNavigate(item)}
                    activeOpacity={0.7}
                  >
                    <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
                      <Ionicons name={item.icon} size={20} color={item.color} />
                    </View>
                    <View style={styles.textBox}>
                      <Text style={[styles.optionText, { color: colors.textDark }]}>
                        {item.title}
                      </Text>
                      <Text style={[styles.optionDesc, { color: colors.textMuted }]}>
                        {item.desc}
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
                  </TouchableOpacity>
                ))}
              </View>
            </GlassCard>
          </MotiView>
        </TouchableWithoutFeedback>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'flex-end',
    paddingBottom: 85,
    paddingHorizontal: 16,
  },
  modalContent: {
    width: '100%',
  },
  menuContainer: {
    padding: 20,
    borderRadius: 24,
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    borderBottomWidth: 1,
    paddingBottom: 12,
  },
  menuTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  menuSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  closeBtn: {
    padding: 2,
  },
  optionsList: {
    gap: 10,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  textBox: {
    flex: 1,
  },
  optionText: {
    fontSize: 14,
    fontWeight: '700',
  },
  optionDesc: {
    fontSize: 11,
    marginTop: 2,
  },
});
