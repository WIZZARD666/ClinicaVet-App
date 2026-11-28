// src/store/citasSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  // Lista de doctores de la clínica para el selector
  doctores: [
    {
      id: "1",
      nombre: "Dra. Ana María Camacaro",
      especialidad: "Medicina General y Cirugía",
    },
    {
      id: "2",
      nombre: "Dr. Luis Eduardo Mendoza",
      especialidad: "Traumatología y Diagnóstico",
    },
  ],
  lista: [
    {
      id: "1",
      id_paciente: "1",
      id_doctor: "1",
      title: "Control Post-Quirúrgico",
      motivo_breve: "Retiro de puntos y revisión de herida abdominal",
      fecha_hora_inicio: "2026-11-26 10:30",
      fecha_hora_fin: "2026-11-26 11:15",
      precio_usd: "20.00",
      estado: "Pendiente",
    },
    {
      id: "2",
      id_paciente: "2",
      id_doctor: "1",
      title: "Refuerzo Triple Felina",
      motivo_breve: "Vacunación anual y desparasitación interna",
      fecha_hora_inicio: "2026-11-26 11:45",
      fecha_hora_fin: "2026-11-26 12:15",
      precio_usd: "25.50",
      estado: "Pendiente",
    },
    {
      id: "3",
      id_paciente: "3",
      id_doctor: "2",
      title: "Evaluación Respiratoria",
      motivo_breve: "Chequeo de vías respiratorias y profilaxis",
      fecha_hora_inicio: "2026-11-27 14:00",
      fecha_hora_fin: "2026-11-27 14:45",
      precio_usd: "30.00",
      estado: "Pagada",
    },
  ],
};

const citasSlice = createSlice({
  name: "citas",
  initialState,
  reducers: {
    agregarCita: (state, action) => {
      state.lista.unshift({
        ...action.payload,
        id: String(Date.now()),
        estado: "Pendiente", // Internamente siempre nace en Pendiente al registrarse
      });
    },
    editarCita: (state, action) => {
      const idx = state.lista.findIndex((c) => c.id === action.payload.id);
      if (idx !== -1) {
        state.lista[idx] = { ...state.lista[idx], ...action.payload };
      }
    },
    eliminarCita: (state, action) => {
      state.lista = state.lista.filter((c) => c.id !== action.payload);
    },
    marcarCitaPagada: (state, action) => {
      const cita = state.lista.find(
        (c) => String(c.id) === String(action.payload),
      );
      if (cita) {
        cita.estado = "Pagada";
      }
    },
  },
});

export const { agregarCita, editarCita, eliminarCita, marcarCitaPagada } =
  citasSlice.actions;
export default citasSlice.reducer;
