// src/store/pagosSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tasa_bcv: "52.40", // Tasa BCV inicial editable en memoria
  lista: [
    {
      id: "1",
      numeroFactura: "FAC-2026-104",
      id_cita: "3",
      cliente: "Mariana Gómez Rivas",
      paciente: "Rocky",
      concepto: "Evaluación Respiratoria y Profilaxis",
      monto_total_usd: "30.00",
      tasa_utilizada: "52.40",
      monto_total_bs: "1572.00",
      detalles_pago: [
        {
          id_metodo: "1",
          nombre_metodo: "Pago Móvil",
          monto_usd: "30.00",
          monto_bs: "1572.00",
          referencia: "984512",
        },
      ],
      fecha: "2026-11-26",
      status: "Pagado",
    },
  ],
};

const pagosSlice = createSlice({
  name: "pagos",
  initialState,
  reducers: {
    actualizarTasaBcv: (state, action) => {
      state.tasa_bcv = String(action.payload);
    },
    registrarPago: (state, action) => {
      const nuevoNumero = `FAC-2026-${105 + state.lista.length}`;
      state.lista.unshift({
        ...action.payload,
        id: String(Date.now()),
        numeroFactura: nuevoNumero,
        fecha: new Date().toISOString().split("T")[0],
        status: "Pagado",
      });
    },
    eliminarPago: (state, action) => {
      state.lista = state.lista.filter((p) => p.id !== action.payload);
    },
  },
});

export const { actualizarTasaBcv, registrarPago, eliminarPago } =
  pagosSlice.actions;
export default pagosSlice.reducer;
