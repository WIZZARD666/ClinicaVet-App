// src/components/PagoModal.jsx
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useLanguage } from "../constants/LanguageContext";
import { useTheme } from "../constants/ThemeContext";
import { actualizarTasaBcv } from "../store/pagosSlice";
import BaseFormModal from "./BaseFormModal";
import CustomInput from "./CustomInput";
import CustomSelect from "./CustomSelect";

const NOMBRES_METODOS = {
  1: "Pago Móvil",
  2: "Efectivo USD",
  3: "Zelle",
  4: "Transferencia Bs",
};

const OPCIONES_METODOS = [
  { label: "1 - Pago Móvil", value: "1" },
  { label: "2 - Efectivo USD", value: "2" },
  { label: "3 - Zelle", value: "3" },
  { label: "4 - Transferencia Bs", value: "4" },
];

export default function PagoModal({ visible, onClose, onSave }) {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();
  const dispatch = useDispatch();

  const citas = useSelector((state) => state.citas.lista);
  const pacientes = useSelector((state) => state.pacientes.lista);
  const clientes = useSelector((state) => state.clientes.lista);
  const tasaBcvGlobal = useSelector((state) => state.pagos.tasa_bcv);

  const citasPendientes = citas.filter((c) => c.estado === "Pendiente");

  const opcionesCitas = citasPendientes.map((c) => {
    const pac = pacientes.find((p) => String(p.id) === String(c.id_paciente));
    return {
      label: `#${c.id} • ${c.title} (${pac?.nombre || "Paciente"}) - $${c.precio_usd}`,
      value: String(c.id),
    };
  });

  const [carrito, setCarrito] = useState([]);
  const [errorCarrito, setErrorCarrito] = useState("");

  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      id_cita: "",
      tasa_utilizada: tasaBcvGlobal,
      concepto: "",
      id_metodo: "1",
      monto_abono_usd: "",
      referencia: "",
    },
  });

  const idCitaSeleccionada = watch("id_cita");
  const tasaActual = watch("tasa_utilizada");
  const montoAbonoUsd = watch("monto_abono_usd");
  const idMetodoActual = watch("id_metodo");
  const referenciaActual = watch("referencia");

  const montoAbonoBs = (
    (parseFloat(montoAbonoUsd) || 0) * (parseFloat(tasaActual) || 0)
  ).toFixed(2);

  const citaObj = citasPendientes.find(
    (c) => String(c.id) === String(idCitaSeleccionada),
  );
  const precioCitaUsd = citaObj ? parseFloat(citaObj.precio_usd) : 0;
  const precioCitaBs = (precioCitaUsd * (parseFloat(tasaActual) || 0)).toFixed(
    2,
  );

  const totalCarritoNum = carrito.reduce(
    (acc, item) => acc + parseFloat(item.monto_usd),
    0,
  );
  const totalCarritoUsd = totalCarritoNum.toFixed(2);
  const totalCarritoBs = carrito
    .reduce((acc, item) => acc + parseFloat(item.monto_bs), 0)
    .toFixed(2);

  const restanteNum = Math.max(
    0,
    Number((precioCitaUsd - totalCarritoNum).toFixed(2)),
  );
  const restanteUsd = restanteNum.toFixed(2);
  const estaCuadrado =
    citaObj && Math.abs(precioCitaUsd - totalCarritoNum) < 0.01;

  useEffect(() => {
    if (visible) {
      setCarrito([]);
      setErrorCarrito("");
      reset({
        id_cita: "",
        tasa_utilizada: tasaBcvGlobal,
        concepto: "",
        id_metodo: "1",
        monto_abono_usd: "",
        referencia: "",
      });
    }
  }, [visible, tasaBcvGlobal, reset]);

  const handleSelectCita = (citaId) => {
    setValue("id_cita", citaId);
    setCarrito([]);
    setErrorCarrito("");
    const encontrada = citasPendientes.find(
      (c) => String(c.id) === String(citaId),
    );
    if (encontrada) {
      setValue("monto_abono_usd", parseFloat(encontrada.precio_usd).toFixed(2));
      setValue("concepto", `Pago ${encontrada.title}`.slice(0, 40));
    }
  };

  const handleSyncBcv = () => {
    if (
      !/^[0-9]+(\.[0-9]{1,2})?$/.test(tasaActual) ||
      parseFloat(tasaActual) <= 0
    ) {
      const msg = "Tasa requerida en formato válido (ej: 52.40).";
      Platform.OS === "web" ? window.alert(msg) : Alert.alert("Tasa BCV", msg);
      return;
    }
    dispatch(actualizarTasaBcv(tasaActual));
    const okMsg = `Tasa BCV actualizada a Bs. ${tasaActual} en el sistema.`;
    Platform.OS === "web"
      ? window.alert(okMsg)
      : Alert.alert("Tasa BCV Actualizada", okMsg);
  };

  const handleAgregarAlCarrito = () => {
    setErrorCarrito("");
    if (!idCitaSeleccionada || !citaObj) {
      setErrorCarrito("Seleccione primero una cita pendiente.");
      return;
    }
    if (restanteNum <= 0) {
      setErrorCarrito("Ya se cubrió el monto total de la cita.");
      return;
    }
    if (!/^[0-9]+$/.test(idMetodoActual)) {
      setErrorCarrito("Seleccione un método de pago.");
      return;
    }
    if (
      !/^[0-9]+(\.[0-9]{1,2})?$/.test(montoAbonoUsd) ||
      parseFloat(montoAbonoUsd) <= 0
    ) {
      setErrorCarrito("Indique un monto válido mayor a 0.");
      return;
    }

    const abonoNum = parseFloat(montoAbonoUsd);
    if (abonoNum > restanteNum + 0.001) {
      setErrorCarrito(
        `El monto excede lo que falta por pagar ($${restanteUsd} USD).`,
      );
      return;
    }

    if (
      !/^[0-9]+(\.[0-9]{1,2})?$/.test(tasaActual) ||
      parseFloat(tasaActual) <= 0
    ) {
      setErrorCarrito("Tasa requerida.");
      return;
    }
    if (String(idMetodoActual) !== "2" && !referenciaActual.trim()) {
      setErrorCarrito("Ingrese el número de referencia para este método.");
      return;
    }

    const nuevoItem = {
      uid: String(Date.now()),
      id_metodo: String(idMetodoActual),
      nombre_metodo: NOMBRES_METODOS[Number(idMetodoActual)],
      monto_usd: abonoNum.toFixed(2),
      monto_bs: montoAbonoBs,
      referencia:
        String(idMetodoActual) === "2" ? "Efectivo" : referenciaActual.trim(),
    };

    const nuevoCarrito = [...carrito, nuevoItem];
    setCarrito(nuevoCarrito);

    const acumulado = nuevoCarrito.reduce(
      (acc, i) => acc + parseFloat(i.monto_usd),
      0,
    );
    const queda = Math.max(0, Number((precioCitaUsd - acumulado).toFixed(2)));
    setValue("monto_abono_usd", queda > 0 ? queda.toFixed(2) : "");
    setValue("referencia", "");
  };

  const handleQuitarDelCarrito = (uid) => {
    setErrorCarrito("");
    const nuevoCarrito = carrito.filter((item) => item.uid !== uid);
    setCarrito(nuevoCarrito);

    if (citaObj) {
      const acumulado = nuevoCarrito.reduce(
        (acc, i) => acc + parseFloat(i.monto_usd),
        0,
      );
      const queda = Math.max(0, Number((precioCitaUsd - acumulado).toFixed(2)));
      setValue("monto_abono_usd", queda > 0 ? queda.toFixed(2) : "");
    }
  };

  const onSubmit = (data) => {
    setErrorCarrito("");
    if (!citaObj) {
      setErrorCarrito("Seleccione una cita pendiente.");
      return;
    }
    if (carrito.length === 0) {
      setErrorCarrito(
        `Debe agregar al menos un método de pago por $${precioCitaUsd.toFixed(2)} USD.`,
      );
      return;
    }
    if (Math.abs(precioCitaUsd - totalCarritoNum) > 0.01) {
      setErrorCarrito(
        `El pago debe cubrir el monto exacto ($${precioCitaUsd.toFixed(2)} USD). Faltan $${restanteUsd} USD.`,
      );
      return;
    }

    const paciente = pacientes.find(
      (p) => String(p.id) === String(citaObj?.id_paciente),
    );
    const cliente = clientes.find(
      (c) => String(c.id) === String(paciente?.id_cliente),
    );

    onSave({
      id_cita: String(data.id_cita),
      cliente: cliente
        ? `${cliente.nombre} ${cliente.apellido}`
        : "Cliente General",
      paciente: paciente ? paciente.nombre : "Paciente",
      concepto: data.concepto.trim(),
      monto_total_usd: totalCarritoUsd,
      tasa_utilizada: parseFloat(data.tasa_utilizada).toFixed(2),
      monto_total_bs: totalCarritoBs,
      detalles_pago: carrito,
    });
    onClose();
  };

  return (
    <BaseFormModal
      visible={visible}
      title={`Registrar Pago • ${t("billing")}`}
      submitLabel="Registrar Pago"
      onClose={onClose}
      onSubmit={handleSubmit(onSubmit)}
      skeletonCount={6}
    >
      {/* 1. Selector de Cita Pendiente */}
      <Controller
        control={control}
        name="id_cita"
        rules={{
          required: "Seleccione una cita.",
          pattern: { value: /^[0-9]+$/, message: "Seleccione una cita." },
        }}
        render={({ field: { value } }) => (
          <CustomSelect
            label="Cita Pendiente a Cobrar"
            value={value}
            options={opcionesCitas}
            onSelect={handleSelectCita}
            placeholder={
              opcionesCitas.length > 0
                ? "Seleccione una cita pendiente..."
                : "No hay citas pendientes por cobrar"
            }
            error={errors.id_cita?.message}
          />
        )}
      />

      {/* Casilla Resumen del Monto a Pagar / Restante */}
      {citaObj && (
        <View
          style={[
            styles.summaryBox,
            {
              borderColor: estaCuadrado ? "#10b981" : colors.vetPrimaryBlue,
              backgroundColor: estaCuadrado
                ? isDarkMode
                  ? "rgba(16, 185, 129, 0.15)"
                  : "#ecfdf5"
                : isDarkMode
                  ? "#0f172a"
                  : "#eff6ff",
            },
          ]}
        >
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.textDark }]}>
              Monto Total a Pagar:
            </Text>
            <Text style={[styles.summaryTotal, { color: colors.vetDeepBlue }]}>
              ${precioCitaUsd.toFixed(2)} USD (Bs. {precioCitaBs})
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.textDark }]}>
              Abonado en Carrito:
            </Text>
            <Text
              style={[styles.summaryPaid, { color: colors.vetPrimaryBlue }]}
            >
              ${totalCarritoUsd} USD
            </Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryRow}>
            <Text style={[styles.summaryLabel, { color: colors.textDark }]}>
              {estaCuadrado ? "Estado del Cuadre:" : "Falta por Pagar:"}
            </Text>
            <Text
              style={[
                styles.summaryRemaining,
                {
                  color: estaCuadrado
                    ? isDarkMode
                      ? "#34d399"
                      : "#059669"
                    : isDarkMode
                      ? "#f87171"
                      : "#dc2626",
                },
              ]}
            >
              {estaCuadrado
                ? "✅ Monto exacto cubierto"
                : `$${restanteUsd} USD`}
            </Text>
          </View>
        </View>
      )}

      {/* 2. Tasa BCV + Botón rápido de actualización */}
      <View style={styles.bcvRow}>
        <View style={{ flex: 1 }}>
          <Controller
            control={control}
            name="tasa_utilizada"
            rules={{
              required: "Tasa requerida.",
              pattern: {
                value: /^[0-9]+(\.[0-9]{1,2})?$/,
                message: "Tasa requerida.",
              },
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomInput
                label="Tasa BCV (Bs / USD)"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="52.40"
                keyboardType="decimal-pad"
                error={errors.tasa_utilizada?.message}
                icon="trending-up-outline"
              />
            )}
          />
        </View>
        <TouchableOpacity
          style={[styles.bcvBtn, { backgroundColor: colors.vetPrimaryBlue }]}
          onPress={handleSyncBcv}
          activeOpacity={0.8}
        >
          <Ionicons name="refresh" size={18} color="#fff" />
          <Text style={styles.bcvBtnText}>Actualizar BCV</Text>
        </TouchableOpacity>
      </View>

      {/* 3. Concepto del Pago */}
      <Controller
        control={control}
        name="concepto"
        rules={{
          required: "Concepto inválido (Max 40 caracteres).",
          maxLength: {
            value: 40,
            message: "Concepto inválido (Max 40 caracteres).",
          },
          pattern: {
            value: /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑ\s\.,\+\-]+$/,
            message: "Concepto inválido (Max 40 caracteres).",
          },
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <CustomInput
            label="Concepto del Pago"
            value={value}
            onChangeText={(txt) => onChange(txt.slice(0, 40))}
            onBlur={onBlur}
            placeholder="Ej: Consulta General"
            error={errors.concepto?.message}
            icon="document-text-outline"
          />
        )}
      />

      {/* 4. Sección para agregar métodos al carrito multipago */}
      <View
        style={[
          styles.subCard,
          {
            borderColor: colors.borderLight,
            backgroundColor: isDarkMode
              ? "#0f172a"
              : "rgba(248, 250, 252, 0.9)",
          },
        ]}
      >
        <Text style={[styles.subCardTitle, { color: colors.vetDeepBlue }]}>
          Agregar Método de Pago {citaObj ? `(Faltan: $${restanteUsd})` : ""}
        </Text>

        <Controller
          control={control}
          name="id_metodo"
          render={({ field: { onChange, value } }) => (
            <CustomSelect
              label="Método de Pago"
              value={value}
              options={OPCIONES_METODOS}
              onSelect={onChange}
            />
          )}
        />

        <View style={styles.amountsRow}>
          <View style={{ flex: 1 }}>
            <Controller
              control={control}
              name="monto_abono_usd"
              render={({ field: { onChange, onBlur, value } }) => (
                <CustomInput
                  label="Monto a Abonar (USD $)"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholder="20.00"
                  keyboardType="decimal-pad"
                  icon="cash-outline"
                />
              )}
            />
          </View>

          <View
            style={[
              styles.bsCalcBox,
              {
                backgroundColor: isDarkMode
                  ? "rgba(14, 165, 233, 0.16)"
                  : "#e0f2fe",
              },
            ]}
          >
            <Text style={[styles.bsCalcLabel, { color: colors.textMuted }]}>
              Equivalente Bs.
            </Text>
            <Text
              style={[styles.bsCalcValue, { color: colors.vetPrimaryBlue }]}
            >
              Bs. {montoAbonoBs}
            </Text>
          </View>
        </View>

        {String(idMetodoActual) !== "2" && (
          <Controller
            control={control}
            name="referencia"
            render={({ field: { onChange, onBlur, value } }) => (
              <CustomInput
                label="N° Referencia"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                placeholder="Ej: 123456"
                keyboardType="numeric"
                icon="keypad-outline"
              />
            )}
          />
        )}

        {errorCarrito ? (
          <Text style={styles.errorText}>{errorCarrito}</Text>
        ) : null}

        <TouchableOpacity
          style={[
            styles.addCartBtn,
            {
              backgroundColor: estaCuadrado
                ? "#64748b"
                : colors.vetSecondaryBlue,
            },
          ]}
          onPress={handleAgregarAlCarrito}
          activeOpacity={0.85}
        >
          <Ionicons name="cart-outline" size={18} color="#fff" />
          <Text style={styles.addCartText}>Agregar al Carrito</Text>
        </TouchableOpacity>
      </View>

      {/* 5. Vista del Carrito de Métodos Agregados */}
      {carrito.length > 0 && (
        <View
          style={[
            styles.cartContainer,
            {
              borderColor: colors.vetPrimaryBlue,
              backgroundColor: isDarkMode ? "#0f172a" : "#f0f9ff",
            },
          ]}
        >
          <Text style={[styles.cartTitle, { color: colors.vetDeepBlue }]}>
            Métodos en Carrito ({carrito.length})
          </Text>

          {carrito.map((item) => (
            <View
              key={item.uid}
              style={[
                styles.cartRow,
                { borderBottomColor: colors.borderLight },
              ]}
            >
              <View style={{ flex: 1 }}>
                <Text style={[styles.cartMethod, { color: colors.textDark }]}>
                  {item.nombre_metodo}{" "}
                  {item.referencia !== "Efectivo"
                    ? `(Ref: ${item.referencia})`
                    : ""}
                </Text>
                <Text style={[styles.cartAmounts, { color: colors.textMuted }]}>
                  ${item.monto_usd} USD • Bs. {item.monto_bs}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => handleQuitarDelCarrito(item.uid)}
              >
                <Ionicons name="close-circle" size={22} color="#ef4444" />
              </TouchableOpacity>
            </View>
          ))}

          <View style={styles.cartTotalRow}>
            <Text style={[styles.cartTotalLabel, { color: colors.textDark }]}>
              Total en Carrito:
            </Text>
            <Text
              style={[styles.cartTotalValue, { color: colors.vetPrimaryBlue }]}
            >
              ${totalCarritoUsd} USD (Bs. {totalCarritoBs})
            </Text>
          </View>
        </View>
      )}
    </BaseFormModal>
  );
}

const styles = StyleSheet.create({
  summaryBox: {
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 2,
  },
  summaryLabel: { fontSize: 12, fontWeight: "700" },
  summaryTotal: { fontSize: 14, fontWeight: "800" },
  summaryPaid: { fontSize: 13, fontWeight: "700" },
  summaryDivider: {
    height: 1,
    backgroundColor: "rgba(148, 163, 184, 0.3)",
    marginVertical: 6,
  },
  summaryRemaining: { fontSize: 14, fontWeight: "800" },
  bcvRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  bcvBtn: {
    height: 46,
    paddingHorizontal: 12,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 8,
  },
  bcvBtnText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  subCard: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
  },
  subCardTitle: { fontSize: 14, fontWeight: "800", marginBottom: 10 },
  amountsRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  bsCalcBox: {
    flex: 1,
    height: 48,
    borderRadius: 10,
    paddingHorizontal: 12,
    justifyContent: "center",
    marginTop: 6,
  },
  bsCalcLabel: { fontSize: 11, fontWeight: "600" },
  bsCalcValue: { fontSize: 15, fontWeight: "800" },
  errorText: {
    color: "#ef4444",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 8,
  },
  addCartBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 11,
    borderRadius: 10,
    gap: 6,
  },
  addCartText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  cartContainer: {
    borderWidth: 1.5,
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
  },
  cartTitle: { fontSize: 14, fontWeight: "800", marginBottom: 8 },
  cartRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 6,
    borderBottomWidth: 1,
  },
  cartMethod: { fontSize: 13, fontWeight: "700" },
  cartAmounts: { fontSize: 12 },
  cartTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
    paddingTop: 4,
  },
  cartTotalLabel: { fontSize: 13, fontWeight: "800" },
  cartTotalValue: { fontSize: 14, fontWeight: "800" },
});
