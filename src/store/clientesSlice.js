// src/store/clientesSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  lista: [
    {
      id: "1",
      nombre: "Carlos",
      apellido: "Pérez Silva",
      telefono: "0414-5551234",
      correo: "carlos.perez@gmail.com",
      direccion: "Urb. Los Leones, Calle 3, Qta. Bella Vista",
      mascotas: "Firulais (Golden), Misi (Gato)",
      status: "Activo",
    },
    {
      id: "2",
      nombre: "Mariana",
      apellido: "Gómez Rivas",
      telefono: "0424-8889911",
      correo: "mariana.vet@outlook.com",
      direccion: "Av. Las Palmas, Torre Residencial B, Apto 5-A",
      mascotas: "Rocky (Bulldog Francés)",
      status: "Activo",
    },
    {
      id: "3",
      nombre: "Alejandro",
      apellido: "Hernández Vera",
      telefono: "0412-3344556",
      correo: "ale.hernandez@hotmail.com",
      direccion: "Carrera 19 entre Calles 10 y 11, Casa #10-42",
      mascotas: "Luna (Pastor Alemán)",
      status: "Inactivo",
    },
    {
      id: "4",
      nombre: "Beatriz",
      apellido: "Campos Duarte",
      telefono: "0416-7788990",
      correo: "bcampos@empresa.com",
      direccion: "Conjunto Residencial El Trébol, Villa 12",
      mascotas: "Pelusa (Gato Persa)",
      status: "Activo",
    },
    {
      id: "5",
      nombre: "José Gregorio",
      apellido: "Martínez Mora",
      telefono: "0414-9988776",
      correo: "jgregorio.martinez@gmail.com",
      direccion: "Av. Venezuela con Av. Bracamonte, Edif. Centro",
      mascotas: "Thor (Rottweiler)",
      status: "Activo",
    },
  ],
};

const clientesSlice = createSlice({
  name: "clientes",
  initialState,
  reducers: {
    agregarCliente: (state, action) => {
      state.lista.unshift({
        ...action.payload,
        id: String(Date.now()),
        status: "Activo",
        mascotas: "Sin mascota asignada",
      });
    },
    editarCliente: (state, action) => {
      const idx = state.lista.findIndex((c) => c.id === action.payload.id);
      if (idx !== -1) {
        state.lista[idx] = { ...state.lista[idx], ...action.payload };
      }
    },
    eliminarCliente: (state, action) => {
      state.lista = state.lista.filter((c) => c.id !== action.payload);
    },
  },
});

export const { agregarCliente, editarCliente, eliminarCliente } =
  clientesSlice.actions;
export default clientesSlice.reducer;
