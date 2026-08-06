import type { ModalOptions } from "@modals/ModalBuilder";
import { useState } from "react";

export type UseErrorReturnType = {
  set: (id: string) => void;
  remove: (id: string) => void;
  getCurrent: () => string;
  hasErrors: () => boolean;
}

export function useError(options: ModalOptions): UseErrorReturnType {
  const [errors, setErrors] = useState<ModalErrors>({});

  function changeError(id: string, data: ModalError) {
    setErrors(prev => ({
      ...prev,
      [id]: data
    }));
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
  
  function set(id: string) {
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

export type ModalError = string | null;
export type ModalErrors = Record<string, ModalError>;