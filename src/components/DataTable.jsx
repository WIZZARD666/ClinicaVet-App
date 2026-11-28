// src/components/DataTable.jsx
import { Ionicons } from "@expo/vector-icons";
import { AnimatePresence, MotiView } from "moti";
import { Skeleton } from "moti/skeleton";
import { useMemo, useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useLanguage } from "../constants/LanguageContext";
import { useTheme } from "../constants/ThemeContext";
import GlassCard from "./GlassCard";

export default function DataTable({
  data = [],
  columns = [],
  searchKeys = ["nombre"],
  filterOptions = [],
  filterKey = "status",
  onEdit,
  onDelete,
  onAddNew,
  addNewLabel,
  loading = false,
  emptyMessage,
}) {
  const { colors, isDarkMode } = useTheme();
  const { t } = useLanguage();
  const colorMode = isDarkMode ? "dark" : "light";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("Todos");

  // Filtrado reactivo en tiempo real
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      if (selectedFilter !== "Todos" && selectedFilter !== "All") {
        const itemVal = item[filterKey];
        if (
          itemVal &&
          String(itemVal).toLowerCase() !== selectedFilter.toLowerCase()
        ) {
          return false;
        }
      }

      if (!searchQuery.trim()) return true;
      const query = searchQuery.toLowerCase().trim();

      return searchKeys.some((key) => {
        const val = item[key];
        return val && String(val).toLowerCase().includes(query);
      });
    });
  }, [data, searchQuery, selectedFilter, searchKeys, filterKey]);

  const handleDeletePrompt = (item) => {
    const mensaje =
      t("confirmDeleteSub") ||
      "¿Estás seguro de que deseas eliminar este registro permanentemente?";

    if (Platform.OS === "web") {
      if (window.confirm(mensaje)) {
        if (onDelete) onDelete(item);
      }
      return;
    }

    Alert.alert(t("confirmDelete") || "Confirmar eliminación", mensaje, [
      { text: t("cancel") || "Cancelar", style: "cancel" },
      {
        text: t("delete") || "Eliminar",
        style: "destructive",
        onPress: () => {
          if (onDelete) onDelete(item);
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* 1. Barra de Búsqueda y Botón de Nuevo Registro */}
      <View style={styles.topControlRow}>
        <View
          style={[
            styles.searchBar,
            {
              backgroundColor: isDarkMode
                ? "rgba(30, 41, 59, 0.85)"
                : "#ffffff",
              borderColor: colors.borderLight,
            },
          ]}
        >
          <Ionicons
            name="search-outline"
            size={17}
            color={colors.vetPrimaryBlue}
            style={{ marginRight: 8 }}
          />
          <TextInput
            style={[styles.searchInput, { color: colors.textDark }]}
            placeholder={t("search") || "Buscar registros..."}
            placeholderTextColor={colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery("")}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Ionicons
                name="close-circle"
                size={17}
                color={colors.textMuted}
              />
            </TouchableOpacity>
          )}
        </View>

        {onAddNew && (
          <TouchableOpacity
            style={[
              styles.addNewBtn,
              { backgroundColor: colors.vetPrimaryBlue },
            ]}
            onPress={onAddNew}
            activeOpacity={0.8}
          >
            <Ionicons name="add" size={20} color="#ffffff" />
            {addNewLabel ? (
              <Text style={styles.addNewText}>{addNewLabel}</Text>
            ) : null}
          </TouchableOpacity>
        )}
      </View>

      {/* 2. Filtros Visuales (Chips) */}
      {filterOptions.length > 0 && (
        <View style={styles.filterRow}>
          {filterOptions.map((filter) => {
            const isSelected = selectedFilter === filter;
            return (
              <TouchableOpacity
                key={filter}
                onPress={() => setSelectedFilter(filter)}
                style={[
                  styles.filterChip,
                  {
                    backgroundColor: isSelected
                      ? colors.vetPrimaryBlue
                      : isDarkMode
                        ? "rgba(30, 41, 59, 0.6)"
                        : colors.vetNeutralWhite,
                    borderColor: isSelected
                      ? colors.vetPrimaryBlue
                      : colors.borderLight,
                  },
                ]}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    {
                      color: isSelected ? "#ffffff" : colors.textMuted,
                      fontWeight: isSelected ? "700" : "500",
                    },
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      {/* 3. Contador de Resultados */}
      <View style={styles.metaRow}>
        <Text style={[styles.metaCount, { color: colors.textMuted }]}>
          {filteredData.length} {t("recordsCount") || "registros encontrados"}
        </Text>
      </View>

      {/* 4. Listado Compacto Tipo Data Table o Skeleton */}
      {loading ? (
        <View style={{ gap: 10 }}>
          {[1, 2, 3].map((idx) => (
            <GlassCard key={idx} style={styles.skeletonCard}>
              <Skeleton.Group show={true}>
                <View style={styles.cardHeaderRow}>
                  <Skeleton
                    colorMode={colorMode}
                    width="60%"
                    height={18}
                    radius={4}
                  />
                  <Skeleton
                    colorMode={colorMode}
                    width={50}
                    height={18}
                    radius={4}
                  />
                </View>
                <View style={{ height: 8 }} />
                <Skeleton
                  colorMode={colorMode}
                  width="80%"
                  height={14}
                  radius={4}
                />
              </Skeleton.Group>
            </GlassCard>
          ))}
        </View>
      ) : filteredData.length === 0 ? (
        <GlassCard style={styles.emptyContainer}>
          <Ionicons
            name="file-tray-outline"
            size={40}
            color={colors.textMuted}
          />
          <Text style={[styles.emptyTitle, { color: colors.vetDeepBlue }]}>
            {emptyMessage || "No se encontraron registros"}
          </Text>
          <Text style={[styles.emptySubtitle, { color: colors.textMuted }]}>
            Intenta cambiar el criterio de búsqueda o el filtro aplicado.
          </Text>
        </GlassCard>
      ) : (
        <View style={styles.tableList}>
          <AnimatePresence>
            {filteredData.map((item, index) => (
              <MotiView
                key={item.id || index}
                from={{ opacity: 0, translateY: 10 }}
                animate={{ opacity: 1, translateY: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  type: "timing",
                  duration: 250,
                  delay: index * 30,
                }}
              >
                <GlassCard style={styles.dataRowCard}>
                  {/* Contenido principal optimizado y compacto */}
                  <View style={styles.cardMainContent}>
                    <View style={{ flex: 1 }}>
                      {columns.map((col) => {
                        if (col.render) {
                          return <View key={col.key}>{col.render(item)}</View>;
                        }
                        return (
                          <View key={col.key} style={styles.columnField}>
                            <Text
                              style={[
                                styles.colValue,
                                { color: colors.textDark },
                              ]}
                            >
                              {item[col.key] || "—"}
                            </Text>
                          </View>
                        );
                      })}
                    </View>

                    {/* Acciones en línea integradas a la derecha para no ocupar espacio abajo */}
                    <View style={styles.inlineActions}>
                      {onEdit && (
                        <TouchableOpacity
                          style={[
                            styles.actionMiniBtn,
                            {
                              backgroundColor: isDarkMode
                                ? "rgba(56, 189, 248, 0.15)"
                                : "#e0f2fe",
                            },
                          ]}
                          onPress={() => onEdit(item)}
                          activeOpacity={0.7}
                        >
                          <Ionicons
                            name="pencil-outline"
                            size={15}
                            color={colors.vetPrimaryBlue}
                          />
                        </TouchableOpacity>
                      )}

                      {onDelete && (
                        <TouchableOpacity
                          style={[
                            styles.actionMiniBtn,
                            {
                              backgroundColor: isDarkMode
                                ? "rgba(248, 113, 113, 0.15)"
                                : "#fee2e2",
                            },
                          ]}
                          onPress={() => handleDeletePrompt(item)}
                          activeOpacity={0.7}
                        >
                          <Ionicons
                            name="trash-outline"
                            size={15}
                            color={colors.vetDangerRed}
                          />
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                </GlassCard>
              </MotiView>
            ))}
          </AnimatePresence>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  topControlRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 10,
    height: 42,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
  },
  addNewBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
    height: 42,
    borderRadius: 12,
  },
  addNewText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "700",
    marginLeft: 4,
  },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginBottom: 10,
  },
  filterChip: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
  },
  filterChipText: {
    fontSize: 11,
  },
  metaRow: {
    marginBottom: 8,
    paddingHorizontal: 2,
  },
  metaCount: {
    fontSize: 11,
    fontWeight: "600",
  },
  tableList: {
    gap: 8,
  },
  dataRowCard: {
    padding: 12,
    borderRadius: 14,
  },
  cardMainContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  columnField: {
    marginBottom: 2,
  },
  colValue: {
    fontSize: 13,
  },
  inlineActions: {
    flexDirection: "row",
    gap: 6,
    marginLeft: 8,
  },
  actionMiniBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  skeletonCard: {
    padding: 12,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    marginTop: 6,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginTop: 8,
    textAlign: "center",
  },
  emptySubtitle: {
    fontSize: 12,
    marginTop: 4,
    textAlign: "center",
  },
});
