// src/app/index.jsx
import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../constants/ThemeContext';
import { useLanguage } from '../constants/LanguageContext';

// Importación de componentes atómicos reutilizables
import GlassCard from '../components/GlassCard';
import HeaderLogo from '../components/HeaderLogo';
import InputTexto from '../components/InputTexto';
import BotonPrincipal from '../components/BotonPrincipal';
import LinkTexto from '../components/LinkTexto';

export default function LoginScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Atención', 'Por favor ingrese su correo y contraseña.');
      return;
    }
    
    // Redirección inmediata al dashboard de la clínica
    router.replace('/tabs/dashboard');
  };

  const handleForgotPassword = () => {
    Alert.alert('Recuperar Cuenta', 'Redirigiendo a recuperación de contraseña...');
  };

  const handleRegister = () => {
    Alert.alert('Registro', 'Redirigiendo a creación de cuenta de la doctora...');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.vetLightBg }]}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        
        {/* Tarjeta translúcida efecto Glassmorphism */}
        <GlassCard animated={true} style={styles.card}>
          <HeaderLogo subtitle={t('appSubtitle')} />

          <InputTexto 
            label="Correo Electrónico"
            value={email}
            onChangeText={setEmail}
            placeholder="doctora@veterinaria.com"
            keyboardType="email-address"
          />

          <InputTexto 
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry={true}
          />

          <LinkTexto 
            text="¿Olvidaste tu contraseña?" 
            onPress={handleForgotPassword} 
            align="flex-end"
          />

          <BotonPrincipal 
            title="Iniciar Sesión" 
            onPress={handleLogin} 
          />

          <View style={styles.registerContainer}>
            <LinkTexto 
              text="¿No tienes cuenta? Regístrate aquí" 
              onPress={handleRegister} 
            />
          </View>
        </GlassCard>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 420,
  },
  registerContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
});
