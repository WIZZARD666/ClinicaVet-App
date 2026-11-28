// src/store/historiasSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  lista: [
    {
      id: "1",
      id_paciente: "1",
      alergias_conocidas: "Ninguna alergia medicamentosa reportada",
      enfermedades_previas: "Otitis externa leve tratada en 2024",
      cirugias_previas: "Esterilización / Castración en 2024",
      dieta_habitual:
        "Alimento seco balanceado para razas grandes (2 veces/día)",
      fecha_actualizacion: "2026-11-18",
    },
    {
      id: "2",
      id_paciente: "2",
      alergias_conocidas:
        "Sensibilidad leve a colorantes artificiales en croquetas",
      enfermedades_previas: "Rinotraqueítis viral felina superada",
      cirugias_previas: "Ovariohisterectomía en 2025",
      dieta_habitual: "Pienso hipoalergénico felino + alimento húmedo",
      fecha_actualizacion: "2026-11-20",
    },
  ],
};

const historiasSlice = createSlice({
  name: "historias",
  initialState,
  reducers: {
    agregarHistoria: (state, action) => {
      state.lista.unshift({
        ...action.payload,
        id: String(Date.now()),
        fecha_actualizacion: new Date().toISOString().split("T")[0],
      });
    },
    editarHistoria: (state, action) => {
      const idx = state.lista.findIndex((h) => h.id === action.payload.id);
      if (idx !== -1) {
        state.lista[idx] = {
          ...state.lista[idx],
          ...action.payload,
          fecha_actualizacion: new Date().toISOString().split("T")[0],
        };
      }
    },
    eliminarHistoria: (state, action) => {
      state.lista = state.lista.filter((h) => h.id !== action.payload);
    },
  },
});

export const { agregarHistoria, editarHistoria, eliminarHistoria } =
  historiasSlice.actions;
export default historiasSlice.reducer;
