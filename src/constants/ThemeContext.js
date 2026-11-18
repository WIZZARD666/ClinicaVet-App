// src/constants/ThemeContext.js
import React, { createContext, useState, useContext } from 'react';

// Definición de las paletas de colores para ambos modos
export const lightColors = {
  vetLightBg: '#f0f4f8',
  vetNeutralWhite: '#ffffff',
  vetDeepBlue: '#1e3a8a',
  vetPrimaryBlue: '#0284c7',
  vetSecondaryBlue: '#0369a1',
  vetPrimaryLight: '#e0f2fe',
  textDark: '#1e293b',
  textMuted: '#64748b',
  borderLight: '#e2e8f0',
  glassBackground: 'rgba(255, 255, 255, 0.85)',
  glassBorder: 'rgba(255, 255, 255, 0.65)',
  
  // Acciones y estados
  vetSuccessGreen: '#16a34a',
  vetSuccessLight: '#dcfce7',
  vetDangerRed: '#ef4444',
  vetDangerLight: '#fee2e2',
  vetWarningYellow: '#f59e0b',
  vetWarningLight: '#fef3c7',
  vetEditBlue: '#0284c7',
  vetEditLight: '#e0f2fe',
  
  // Tarjetas y skeletons
  cardBg: '#ffffff',
  cardShadow: 'rgba(15, 23, 42, 0.08)',
  skeletonBase: '#e2e8f0',
  skeletonHighlight: '#f8fafc',
};

export const darkColors = {
  vetLightBg: '#0f172a',                      // Fondo oscuro profundo
  vetNeutralWhite: '#1e293b',                 // Tarjetas oscuras
  vetDeepBlue: '#f8fafc',                     // Textos principales claros
  vetPrimaryBlue: '#38bdf8',                  // Azul brillante para acentos
  vetSecondaryBlue: '#7dd3fc',
  vetPrimaryLight: '#0369a1',
  textDark: '#f1f5f9',                        // Texto claro principal
  textMuted: '#94a3b8',                       // Texto secundario grisáceo
  borderLight: '#334155',                     // Bordes oscuros sutiles
  glassBackground: 'rgba(30, 41, 59, 0.85)',  // Efecto cristal oscuro
  glassBorder: 'rgba(51, 65, 85, 0.8)',
  
  // Acciones y estados
  vetSuccessGreen: '#22c55e',
  vetSuccessLight: '#064e3b',
  vetDangerRed: '#f87171',
  vetDangerLight: '#7f1d1d',
  vetWarningYellow: '#fbbf24',
  vetWarningLight: '#78350f',
  vetEditBlue: '#38bdf8',
  vetEditLight: '#075985',
  
  // Tarjetas y skeletons
  cardBg: '#1e293b',
  cardShadow: 'rgba(0, 0, 0, 0.4)',
  skeletonBase: '#1e293b',
  skeletonHighlight: '#334155',
};

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  // Selecciona el conjunto de colores activo
  const colors = isDarkMode ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme debe ser utilizado dentro de un ThemeProvider');
  }
  return context;
}
