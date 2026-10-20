export type ModalUseErrorReturnType = {
  set: (id: string, error: string) => void;
  remove: (id: string) => void;
  removeAll: () => void;
  getCurrent: () => string;
  hasErrors: () => boolean;
}

export function useError(): ModalUseErrorReturnType {
  const errors: Record<string, (string | null)> = {};

  function getCurrent(): string {
    const data = Object.values(errors).find(x => x !== null);
    return data ? `ⓘ ${data}` : "";
  }

  function hasErrors(): boolean {
    return Object.values(errors).some(x => x !== null);
  }
  
  function set(id: string, error: string) {
    errors[id] = error;
  }

  function remove(id: string) {
    errors[id] = null;
  }

  function removeAll() {
    for (const key of Object.keys(errors)) {
      errors[key] = null;
    }
  }

  return {
    set,
    remove,
    getCurrent,
    removeAll,
    hasErrors
  };
}