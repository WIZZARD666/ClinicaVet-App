// src/components/CustomInput.jsx
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MotiView, AnimatePresence } from 'moti';
import { useTheme } from '../constants/ThemeContext';

export default function CustomInput({
  label,
  value,
  onChangeText,
  onBlur,
  placeholder,
  error,
  icon,
  secureTextEntry = false,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  editable = true,
  style,
  inputStyle,
}) {
  const { colors, isDarkMode } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = secureTextEntry;

  return (
    <View style={[styles.container, style]}>
      {label ? (
        <View style={styles.labelRow}>
          <Text style={[styles.label, { color: isFocused ? colors.vetPrimaryBlue : colors.textDark }]}>
            {label}
          </Text>
        </View>
      ) : null}

      <View
        style={[
          styles.inputWrapper,
          {
            backgroundColor: isDarkMode ? 'rgba(30, 41, 59, 0.7)' : 'rgba(255, 255, 255, 0.9)',
            borderColor: error
              ? colors.vetDangerRed
              : isFocused
              ? colors.vetPrimaryBlue
              : colors.borderLight,
            shadowColor: isFocused ? colors.vetPrimaryBlue : 'transparent',
            shadowOpacity: isFocused ? 0.2 : 0,
          },
          multiline && { height: 80, alignItems: 'flex-start' },
        ]}
      >
        {icon && (
          <View style={styles.iconContainer}>
            <Ionicons
              name={icon}
              size={18}
              color={error ? colors.vetDangerRed : isFocused ? colors.vetPrimaryBlue : colors.textMuted}
            />
          </View>
        )}

        <TextInput
          style={[
            styles.input,
            {
              color: colors.textDark,
            },
            multiline && styles.multilineInput,
            inputStyle,
          ]}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false);
            if (onBlur) onBlur(e);
          }}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={isPassword && !showPassword}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
          editable={editable}
          autoCapitalize="none"
        />

        {isPassword && (
          <TouchableOpacity
            style={styles.eyeBtn}
            onPress={() => setShowPassword((prev) => !prev)}
            activeOpacity={0.7}
          >
            <Ionicons
              name={showPassword ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Mensaje de error dinámico con animación Moti */}
      <AnimatePresence>
        {error ? (
          <MotiView
            from={{ opacity: 0, translateY: -4, height: 0 }}
            animate={{ opacity: 1, translateY: 0, height: 22 }}
            exit={{ opacity: 0, translateY: -4, height: 0 }}
            transition={{ type: 'timing', duration: 220 }}
            style={styles.errorContainer}
          >
            <Ionicons name="alert-circle" size={13} color={colors.vetDangerRed} style={{ marginRight: 4 }} />
            <Text style={[styles.errorText, { color: colors.vetDangerRed }]} numberOfLines={1}>
              {error}
            </Text>
          </MotiView>
        ) : null}
      </AnimatePresence>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 14,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1.2,
    paddingHorizontal: 12,
    minHeight: 48,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 2,
  },
  iconContainer: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 10,
  },
  multilineInput: {
    textAlignVertical: 'top',
    paddingTop: 8,
  },
  eyeBtn: {
    padding: 6,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    paddingHorizontal: 4,
  },
  errorText: {
    fontSize: 11,
    fontWeight: '500',
    flex: 1,
  },
});
