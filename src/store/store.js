// src/store/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import citasReducer from "./citasSlice";
import clientesReducer from "./clientesSlice";
import historiasReducer from "./historiasSlice";
import pacientesReducer from "./pacientesSlice";
import pagosReducer from "./pagosSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    citas: citasReducer,
    clientes: clientesReducer,
    pacientes: pacientesReducer,
    pagos: pagosReducer,
    historias: historiasReducer,
  },
});
