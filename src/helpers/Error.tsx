import type { ModalOptions } from "@modals/ModalBuilder";

export type ModalUseErrorReturnType = {
  set: (id: string, customError?: string) => void;
  remove: (id: string) => void;
  getCurrent: () => string;
  hasErrors: () => boolean;
}

export function useError(options: ModalOptions): ModalUseErrorReturnType {
  const errors: Record<string, (string | null)> = {};
  function changeError(id: string, data: string | null) {
    errors[id] = data;
  }

  function getMessage(id: string): string {
    const error = options.errorMessages.find(x => x.id == id);
    if (!error) {
      return `Element with the id of '${id}' has an error.`;
    }

    return error.message;
  }

  function getCurrent(): string {
    const data = Object.values(errors).find(x => x != null);
    return data ? `ⓘ ${data}` : "";
  }

  function hasErrors(): boolean {
    return Object.values(errors).some(x => x != null);
  }
  
  function set(id: string, customError?: string) {
    if (customError !== undefined) {
      changeError(id, customError);
      return;
    }

    changeError(id, getMessage(id));
  }

  function remove(id: string) {
    changeError(id, null);
  }

  return {
    set,
    remove,
    getCurrent,
    hasErrors
  };
}