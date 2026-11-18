// src/constants/LanguageContext.js
import React, { createContext, useState, useContext } from 'react';

const translations = {
  es: {
    clinicName: 'Clínica Veterinaria Ana María Camacaro',
    appSubtitle: 'Sistema de Gestión Médica Veterinaria',
    goodMorning: 'Buenos días',
    goodAfternoon: 'Buenas tardes',
    goodEvening: 'Buenas noches',
    welcomeBack: 'Bienvenida',
    doctorTitle: 'Dra. Ana María Camacaro',
    doctorRole: 'Médico Veterinario Principal',
    doctorEmail: 'dra.anamaria@clinicavet.com',
    
    // Tabs & Navigation
    home: 'Inicio',
    settings: 'Ajustes',
    modules: 'Módulos',
    back: 'Volver',

    // Dashboard
    nextAppointment: 'PRÓXIMA CITA EN AGENDA',
    owner: 'Propietario',
    confirmed: 'Confirmada',
    generalMetrics: 'Métricas Generales',
    totalPatients: 'Pacientes Totales',
    activeAppointments: 'Citas de Hoy',
    medicalHistories: 'Historias Activas',
    monthlyIncome: 'Ingresos del Mes',
    efficiencyTitle: 'Eficiencia de Citas',
    efficiencySubtitle: '94% de asistencia cumplida esta semana en la clínica.',
    
    // Modules
    clients: 'Clientes',
    patients: 'Pacientes',
    appointments: 'Citas y Agenda',
    medicalRecords: 'Historias Clínicas',
    billing: 'Pagos y Facturación',
    selectModule: 'Seleccione un Módulo',
    
    // Actions & Common
    search: 'Buscar...',
    filters: 'Filtros',
    all: 'Todos',
    newRegister: 'Nuevo Registro',
    save: 'Guardar',
    cancel: 'Cancelar',
    edit: 'Editar',
    delete: 'Eliminar',
    close: 'Cerrar',
    confirmDelete: '¿Está seguro de eliminar este registro?',
    confirmDeleteSub: 'Esta acción no se puede deshacer.',
    successSave: 'Registro guardado exitosamente.',
    recordsCount: 'registros encontrados',

    // Form Fields
    firstName: 'Nombre',
    lastName: 'Apellido',
    phone: 'Teléfono',
    email: 'Correo Electrónico',
    address: 'Dirección',
    placeholderFirstName: 'Ej. Valentina',
    placeholderLastName: 'Ej. Mendoza',
    placeholderPhone: 'Ej. 0414-1234567',
    placeholderEmail: 'ejemplo@correo.com',
    placeholderAddress: 'Ej. Av. Lara, Res. Los Parques, Apto 4B',

    // Validation Errors
    errFirstName: 'No se aceptan números ni símbolos en el nombre (mín. 2 letras).',
    errLastName: 'No se aceptan números ni símbolos en el apellido (mín. 2 letras).',
    errPhone: 'Formato telefónico no permitido (solo números y guiones, mín. 10 dígitos).',
    errEmail: 'Formato de correo no permitido (ejemplo: usuario@dominio.com).',
    errAddress: 'La dirección es obligatoria y debe tener al menos 5 caracteres.',

    // Settings
    settingsTitle: 'Configuración y Perfil',
    security: 'Seguridad',
    changePassword: 'Cambiar Contraseña',
    preferences: 'Preferencias del Sistema',
    darkMode: 'Modo Oscuro',
    language: 'Idioma del Sistema',
    spanish: 'Español',
    english: 'Inglés',
    support: 'Soporte y Ayuda',
    helpCenter: 'Centro de Ayuda y Manuales',
    logout: 'Cerrar Sesión',
    logoutConfirm: '¿Está segura de que desea salir del sistema?',
  },
  en: {
    clinicName: 'Ana María Camacaro Veterinary Clinic',
    appSubtitle: 'Veterinary Medical Management System',
    goodMorning: 'Good morning',
    goodAfternoon: 'Good afternoon',
    goodEvening: 'Good evening',
    welcomeBack: 'Welcome back',
    doctorTitle: 'Dr. Ana María Camacaro',
    doctorRole: 'Chief Veterinary Physician',
    doctorEmail: 'dr.anamaria@clinicavet.com',

    // Tabs & Navigation
    home: 'Home',
    settings: 'Settings',
    modules: 'Modules',
    back: 'Back',

    // Dashboard
    nextAppointment: 'NEXT SCHEDULED APPOINTMENT',
    owner: 'Owner',
    confirmed: 'Confirmed',
    generalMetrics: 'General Metrics',
    totalPatients: 'Total Patients',
    activeAppointments: "Today's Appointments",
    medicalHistories: 'Active Histories',
    monthlyIncome: 'Monthly Revenue',
    efficiencyTitle: 'Appointment Efficiency',
    efficiencySubtitle: '94% attendance rate achieved this week at the clinic.',

    // Modules
    clients: 'Clients',
    patients: 'Patients',
    appointments: 'Appointments & Calendar',
    medicalRecords: 'Medical Records',
    billing: 'Payments & Billing',
    selectModule: 'Select a Module',

    // Actions & Common
    search: 'Search...',
    filters: 'Filters',
    all: 'All',
    newRegister: 'New Entry',
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',
    close: 'Close',
    confirmDelete: 'Are you sure you want to delete this record?',
    confirmDeleteSub: 'This action cannot be undone.',
    successSave: 'Record saved successfully.',
    recordsCount: 'records found',

    // Form Fields
    firstName: 'First Name',
    lastName: 'Last Name',
    phone: 'Phone Number',
    email: 'Email Address',
    address: 'Address',
    placeholderFirstName: 'e.g. Valentine',
    placeholderLastName: 'e.g. Mendoza',
    placeholderPhone: 'e.g. +1 555-123-4567',
    placeholderEmail: 'example@email.com',
    placeholderAddress: 'e.g. 1200 Sunset Blvd, Suite 4B',

    // Validation Errors
    errFirstName: 'Numbers and symbols are not allowed in the first name (min. 2 chars).',
    errLastName: 'Numbers and symbols are not allowed in the last name (min. 2 chars).',
    errPhone: 'Invalid phone format (numbers and dashes only, min. 10 digits).',
    errEmail: 'Invalid email format (example: user@domain.com).',
    errAddress: 'Address is required and must be at least 5 characters.',

    // Settings
    settingsTitle: 'Settings & Profile',
    security: 'Security',
    changePassword: 'Change Password',
    preferences: 'System Preferences',
    darkMode: 'Dark Mode',
    language: 'System Language',
    spanish: 'Spanish',
    english: 'English',
    support: 'Support & Help',
    helpCenter: 'Help Center & Documentation',
    logout: 'Log Out',
    logoutConfirm: 'Are you sure you want to log out of the system?',
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('es'); // 'es' | 'en'

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'es' ? 'en' : 'es'));
  };

  const t = (key) => {
    if (translations[language] && translations[language][key]) {
      return translations[language][key];
    }
    return translations.es[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage debe ser utilizado dentro de un LanguageProvider');
  }
  return context;
}
