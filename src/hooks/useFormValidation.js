// src/hooks/useFormValidation.js
import { useState, useCallback } from 'react';

const VALIDATION_RULES = {
  nombre: (val, t) => {
    if (!val || val.trim().length === 0) {
      return t ? t('errFirstName') : 'El nombre es obligatorio.';
    }
    if (/\d/.test(val)) {
      return 'Formato no permitido: No se aceptan números en el nombre.';
    }
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s'-]+$/.test(val.trim())) {
      return 'Formato no permitido: Solo se permiten letras.';
    }
    if (val.trim().length < 2) {
      return 'El nombre debe contener al menos 2 letras.';
    }
    return '';
  },
  apellido: (val, t) => {
    if (!val || val.trim().length === 0) {
      return t ? t('errLastName') : 'El apellido es obligatorio.';
    }
    if (/\d/.test(val)) {
      return 'Formato no permitido: No se aceptan números en el apellido.';
    }
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s'-]+$/.test(val.trim())) {
      return 'Formato no permitido: Solo se permiten letras.';
    }
    if (val.trim().length < 2) {
      return 'El apellido debe contener al menos 2 letras.';
    }
    return '';
  },
  telefono: (val, t) => {
    if (!val || val.trim().length === 0) {
      return 'El teléfono de contacto es obligatorio.';
    }
    const digitsOnly = val.replace(/\D/g, '');
    if (/[a-zA-Z]/.test(val)) {
      return 'Formato no permitido: El teléfono no puede contener letras.';
    }
    if (digitsOnly.length < 10) {
      return 'Formato incompleto: Debe contener al menos 10 dígitos (ej. 0414-1234567).';
    }
    return '';
  },
  correo: (val, t) => {
    if (!val || val.trim().length === 0) {
      return 'El correo electrónico es obligatorio.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val.trim())) {
      return 'Formato de correo inválido (ejemplo: usuario@correo.com).';
    }
    return '';
  },
  direccion: (val, t) => {
    if (!val || val.trim().length === 0) {
      return 'La dirección de residencia es obligatoria.';
    }
    if (val.trim().length < 5) {
      return 'La dirección debe ser descriptiva (mínimo 5 caracteres).';
    }
    return '';
  },
};

export function useFormValidation(initialValues = {}, t = null) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = useCallback((name, value) => {
    if (VALIDATION_RULES[name]) {
      return VALIDATION_RULES[name](value, t);
    }
    return '';
  }, [t]);

  const handleChange = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    const errorMsg = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  }, [validateField]);

  const handleBlur = useCallback((name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errorMsg = validateField(name, values[name] || '');
    setErrors((prev) => ({ ...prev, [name]: errorMsg }));
  }, [validateField, values]);

  const validateAll = useCallback(() => {
    const newErrors = {};
    let isAllValid = true;

    Object.keys(VALIDATION_RULES).forEach((field) => {
      const errorMsg = validateField(field, values[field] || '');
      if (errorMsg) {
        newErrors[field] = errorMsg;
        isAllValid = false;
      }
    });

    setErrors(newErrors);
    setTouched({
      nombre: true,
      apellido: true,
      telefono: true,
      correo: true,
      direccion: true,
    });

    return isAllValid;
  }, [validateField, values]);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateAll,
    resetForm,
    setValues,
  };
}
