// src/store/authSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  usuarioActivo: null,
  errorLogin: null,
  usuarios: [
    {
      id: "1",
      tipo_documento: "V",
      documento_usuario: "12345678",
      contrasena: "Admin12.",
      correo: "admin@gmail.com",
      id_rol: "1",
      rol: "Administrador",
      nombre: "Admin",
      apellido: "Prueba",
      genero: "Masculino",
    },
    {
      id: "2",
      tipo_documento: "V",
      documento_usuario: "31123456",
      contrasena: "Clave12*",
      correo: "sebastian@veterinaria.com",
      id_rol: "1",
      rol: "Administrador",
      nombre: "Sebastián",
      apellido: "Ocando",
      genero: "Masculino",
    },
  ],
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    iniciarSesion: (state, action) => {
      const { tipo_documento, documento_usuario, contrasena } = action.payload;
      const encontrado = state.usuarios.find(
        (u) =>
          u.tipo_documento === tipo_documento &&
          String(u.documento_usuario) === String(documento_usuario).trim() &&
          u.contrasena === contrasena,
      );

      if (encontrado) {
        state.usuarioActivo = {
          ...encontrado,
          cedula: `${encontrado.tipo_documento}-${encontrado.documento_usuario}`,
        };
        state.errorLogin = null;
      } else {
        state.usuarioActivo = null;
        state.errorLogin = "Cédula o contraseña incorrectas.";
      }
    },
    limpiarErrorLogin: (state) => {
      state.errorLogin = null;
    },
    cerrarSesion: (state) => {
      state.usuarioActivo = null;
      state.errorLogin = null;
    },
    registrarUsuario: (state, action) => {
      const data = action.payload;
      const nuevo = {
        id: String(Date.now()),
        tipo_documento: data.tipo_documento || "V",
        documento_usuario: String(data.usuario_num).trim(),
        contrasena: data.clave,
        correo: data.correo.trim().toLowerCase(),
        id_rol: "1",
        rol: "Administrador",
        nombre: data.nombre.trim(),
        apellido: data.apellido.trim(),
        genero: data.genero,
      };
      state.usuarios.push(nuevo);
    },
    recuperarClave: (state, action) => {
      const { correo, nuevaClave } = action.payload;
      const idx = state.usuarios.findIndex(
        (u) => u.correo.toLowerCase() === correo.trim().toLowerCase(),
      );
      if (idx !== -1) {
        state.usuarios[idx].contrasena = nuevaClave;
      }
    },
    actualizarPerfil: (state, action) => {
      if (!state.usuarioActivo) return;
      const cambios = {
        nombre: action.payload.nombre.trim(),
        apellido: action.payload.apellido.trim(),
        correo: action.payload.correo.trim().toLowerCase(),
        genero: action.payload.genero,
      };
      state.usuarioActivo = { ...state.usuarioActivo, ...cambios };
      const idx = state.usuarios.findIndex(
        (u) => String(u.id) === String(state.usuarioActivo.id),
      );
      if (idx !== -1) {
        state.usuarios[idx] = { ...state.usuarios[idx], ...cambios };
      }
    },
    cambiarClavePerfil: (state, action) => {
      if (!state.usuarioActivo) return;
      const { nuevaClave } = action.payload;
      state.usuarioActivo.contrasena = nuevaClave;
      const idx = state.usuarios.findIndex(
        (u) => String(u.id) === String(state.usuarioActivo.id),
      );
      if (idx !== -1) {
        state.usuarios[idx].contrasena = nuevaClave;
      }
    },
  },
});

export const {
  iniciarSesion,
  limpiarErrorLogin,
  cerrarSesion,
  registrarUsuario,
  recuperarClave,
  actualizarPerfil,
  cambiarClavePerfil,
} = authSlice.actions;

export default authSlice.reducer;
