// src/store/pacientesSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  lista: [
    {
      id: "1",
      nombre: "Firulais",
      especie: "Canino",
      raza: "Golden Retriever",
      fecha_nacimiento: "2023-05-12",
      sexo: "M",
      color: "Dorado",
      esterilizado: "1",
      id_cliente: "1",
      status: "Tratamiento",
    },
    {
      id: "2",
      nombre: "Misi",
      especie: "Felino",
      raza: "Siamés",
      fecha_nacimiento: "2024-02-20",
      sexo: "F",
      color: "Crema y Marrón",
      esterilizado: "1",
      id_cliente: "1",
      status: "Sano",
    },
    {
      id: "3",
      nombre: "Rocky",
      especie: "Canino",
      raza: "Bulldog Francés",
      fecha_nacimiento: "2022-08-10",
      sexo: "M",
      color: "Atigrado",
      esterilizado: "0",
      id_cliente: "2",
      status: "Vacunado",
    },
    {
      id: "4",
      nombre: "Pelusa",
      especie: "Felino",
      raza: "Persa",
      fecha_nacimiento: "2025-01-15",
      sexo: "F",
      color: "Blanco",
      esterilizado: "0",
      id_cliente: "4",
      status: "Tratamiento",
    },
    {
      id: "5",
      nombre: "Thor",
      especie: "Canino",
      raza: "Rottweiler",
      fecha_nacimiento: "2021-11-03",
      sexo: "M",
      color: "Negro y Fuego",
      esterilizado: "0",
      id_cliente: "5",
      status: "Sano",
    },
  ],
};

const pacientesSlice = createSlice({
  name: "pacientes",
  initialState,
  reducers: {
    agregarPaciente: (state, action) => {
      state.lista.unshift({
        ...action.payload,
        id: String(Date.now()),
        status: "Sano",
      });
    },
    editarPaciente: (state, action) => {
      const idx = state.lista.findIndex((p) => p.id === action.payload.id);
      if (idx !== -1) {
        state.lista[idx] = { ...state.lista[idx], ...action.payload };
      }
    },
    eliminarPaciente: (state, action) => {
      state.lista = state.lista.filter((p) => p.id !== action.payload);
    },
  },
});

export const { agregarPaciente, editarPaciente, eliminarPaciente } =
  pacientesSlice.actions;
export default pacientesSlice.reducer;
