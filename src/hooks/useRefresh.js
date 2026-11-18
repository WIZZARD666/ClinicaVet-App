// src/hooks/useRefresh.js
import { useState, useCallback } from 'react';

/**
 * Hook reutilizable para controlar el estado de Pull-to-Refresh
 * @param {Function} onRefreshAction Acción asíncrona a ejecutar durante la recarga
 * @param {number} minDuration Duración mínima en ms para una experiencia visual suave
 */
export function useRefresh(onRefreshAction, minDuration = 1200) {
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    const startTime = Date.now();
    try {
      if (onRefreshAction) {
        await onRefreshAction();
      }
    } catch (error) {
      console.error('Error during refresh:', error);
    } finally {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, minDuration - elapsed);
      setTimeout(() => {
        setRefreshing(false);
      }, remaining);
    }
  }, [onRefreshAction, minDuration]);

  return { refreshing, onRefresh };
}
