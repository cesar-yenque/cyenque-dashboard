import { signal, computed } from '@angular/core';

type State = {
  loading: boolean;
  data: any | null;
  error: string | null;
  partialErrors: string[];
};

export function createDashboardStore() {

  const state = signal<State>({
    loading: false,
    data: null,
    error: null,
    partialErrors: []
  });

  const isLoading = computed(() => state().loading);
  const data = computed(() => state().data);
  const error = computed(() => state().error);

  function setLoading() {
    state.update(s => ({ ...s, loading: true, error: null }));
  }

  function setData(data: any, partialErrors: string[]) {
    state.set({
      loading: false,
      data,
      error: null,
      partialErrors
    });
  }

  function setError(message: string) {
    state.set({
      loading: false,
      data: null,
      error: message,
      partialErrors: []
    });
  }

  return {
    state,
    isLoading,
    data,
    error,
    setLoading,
    setData,
    setError
  };
}