/// src/components/RegisterModal.jsx
import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MotiView } from 'moti';
import { Skeleton } from 'moti/skeleton';
import { useTheme } from '../constants/ThemeContext';
import { useLanguage } from '../constants/LanguageContext';
import { useFormValidation } from '../hooks/useFormValidation';
import GlassCard from './GlassCard';
import CustomInput from './CustomInput';
import CustomButton from './CustomButton';

export default function RegisterModal({
  visible = false,
  onClose,
  onSave,
  moduleContext = 'Registro',
  initialData = null,
}) {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();
  const colorMode = isDarkMode ? 'dark' : 'light';

  const [loadingSkeleton, setLoadingSkeleton] = useState(true);
  const prevVisibleRef = useRef(visible);

  const initialFormValues = {
    nombre: initialData?.nombre || '',
    apellido: initialData?.apellido || '',
    telefono: initialData?.telefono || '',
    correo: initialData?.correo || '',
    direccion: initialData?.direccion || '',
  };

  const {
    values,
    errors,
    handleChange,
    handleBlur,
    validateAll,
    resetForm,
    setValues,
  } = useFormValidation(initialFormValues, t);

  useEffect(() => {
    let timer;
    if (visible && !prevVisibleRef.current) {
      if (initialData) {
        setValues({
          nombre: initialData.nombre || '',
          apellido: initialData.apellido || '',
          telefono: initialData.telefono || '',
          correo: initialData.correo || '',
          direccion: initialData.direccion || '',
        });
      } else {
        resetForm();
      }

      timer = setTimeout(() => {
        setLoadingSkeleton(false);
      }, 500);
    } else if (!visible && prevVisibleRef.current) {
      setLoadingSkeleton(true);
    }

    prevVisibleRef.current = visible;

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [visible, initialData, resetForm, setValues]);

  const handleClose = () => {
    resetForm();
    if (onClose) onClose();
  };

  const handleSubmit = () => {
    const isValid = validateAll();
    if (isValid) {
      if (onSave) {
        onSave({
          ...values,
          id: initialData?.id || Date.now().toString(),
        });
      }
      handleClose();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardContainer}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={handleClose}
        >
          <TouchableWithoutFeedback>
            <View style={styles.modalContentWrapper}>
              <GlassCard style={styles.modalCard}>
                {/* Header Limpio y sin repeticiones */}
                <View style={[styles.modalHeader, { borderBottomColor: colors.borderLight }]}>
                  <View style={styles.headerTitleBox}>
                    <Text style={[styles.modalTitle, { color: colors.vetDeepBlue }]}>
                      {initialData ? `${t('edit')} • ${moduleContext}` : `${t('newRegister')} • ${moduleContext}`}
                    </Text>
                  </View>

                  <TouchableOpacity
                    onPress={handleClose}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    style={styles.closeBtn}
                  >
                    <Ionicons name="close-circle" size={24} color={colors.textMuted} />
                  </TouchableOpacity>
                </View>

                {/* Formulario con Scroll */}
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.scrollForm}
                  keyboardShouldPersistTaps="handled"
                >
                  {loadingSkeleton ? (
                    <View style={styles.skeletonContainer}>
                      <Skeleton.Group show={true}>
                        {[1, 2, 3, 4, 5].map((i) => (
                          <View key={i} style={styles.skeletonInputGroup}>
                            <Skeleton colorMode={colorMode} width="100%" height={46} radius={10} />
                          </View>
                        ))}
                      </Skeleton.Group>
                    </View>
                  ) : (
                    <MotiView
                      from={{ opacity: 0, translateY: 8 }}
                      animate={{ opacity: 1, translateY: 0 }}
                      transition={{ type: 'timing', duration: 200 }}
                      style={styles.inputsContainer}
                    >
                      <CustomInput
                        label={t('firstName')}
                        value={values.nombre}
                        onChangeText={(txt) => handleChange('nombre', txt)}
                        onBlur={() => handleBlur('nombre')}
                        placeholder={t('placeholderFirstName')}
                        error={errors.nombre}
                        icon="person-outline"
                      />
                      <CustomInput
                        label={t('lastName')}
                        value={values.apellido}
                        onChangeText={(txt) => handleChange('apellido', txt)}
                        onBlur={() => handleBlur('apellido')}
                        placeholder={t('placeholderLastName')}
                        error={errors.apellido}
                        icon="person-circle-outline"
                      />
                      <CustomInput
                        label={t('phone')}
                        value={values.telefono}
                        onChangeText={(txt) => handleChange('telefono', txt)}
                        onBlur={() => handleBlur('telefono')}
                        placeholder={t('placeholderPhone')}
                        error={errors.telefono}
                        icon="call-outline"
                        keyboardType="phone-pad"
                      />
                      <CustomInput
                        label={t('email')}
                        value={values.correo}
                        onChangeText={(txt) => handleChange('correo', txt)}
                        onBlur={() => handleBlur('correo')}
                        placeholder={t('placeholderEmail')}
                        error={errors.correo}
                        icon="mail-outline"
                        keyboardType="email-address"
                      />
                      <CustomInput
                        label={t('address')}
                        value={values.direccion}
                        onChangeText={(txt) => handleChange('direccion', txt)}
                        onBlur={() => handleBlur('direccion')}
                        placeholder={t('placeholderAddress')}
                        error={errors.direccion}
                        icon="location-outline"
                        multiline={true}
                        numberOfLines={2}
                      />
                    </MotiView>
                  )}
                </ScrollView>

                {/* Botones de Acción inferiores */}
                <View style={[styles.modalActions, { borderTopColor: colors.borderLight }]}>
                  <CustomButton
                    title={t('cancel')}
                    variant="outline"
                    onPress={handleClose}
                    style={styles.actionBtn}
                  />
                  <CustomButton
                    title={t('save')}
                    variant="primary"
                    icon="checkmark-circle-outline"
                    onPress={handleSubmit}
                    style={styles.actionBtn}
                  />
                </View>
              </GlassCard>
            </View>
          </TouchableWithoutFeedback>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  keyboardContainer: {
    flex: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalContentWrapper: {
    width: '100%',
    maxWidth: 460,
    maxHeight: '82%',
  },
  modalCard: {
    borderRadius: 20,
    padding: 0,
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  headerTitleBox: {
    flex: 1,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  closeBtn: {
    padding: 2,
  },
  scrollForm: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  skeletonContainer: {
    gap: 12,
    paddingVertical: 4,
  },
  skeletonInputGroup: {
    marginBottom: 6,
  },
  inputsContainer: {
    gap: 2,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  actionBtn: {
    minWidth: 100,
  },
});