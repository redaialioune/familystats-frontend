import { useState } from "react";

export type ErrorDataValidators = Record<string, (s: string) => string | null>;
export type UseErrorReturnType = {
  set: (message: string) => void;
  removeDefault: () => void;
  validate: (id: string, value: string) => void;
  getCurrent: () => string;
  hasErrors: () => boolean;
  errorsRecord: Errors;
}

export function useError(validators: ErrorDataValidators): UseErrorReturnType {
  const [errors, setErrors] = useState<Errors>({});

  function changeError(id: string, data: ErrorData) {
    setErrors(prev => ({
      ...prev,
      [id]: data
    }));
  }

  function getCurrent(): string {
    const data = Object.values(errors).find(x => x != null);
    return data ? `ⓘ ${data}` : "";
  }

  function hasErrors(): boolean {
    return Object.values(errors).some(x => x != null);
  }

  function validate(id: string, value: string) {
    const error = validators[id];
    if (!error) {
      return `Element with the id of '${id}' has an error.`;
    }

    const result = error(value);
    changeError(id, result);
  }

  function set(message: string) {
    changeError("default", message);
  }

  function removeDefault() {
    changeError("default", null);
  }

  return {
    set,
    removeDefault,
    validate,
    getCurrent,
    hasErrors,
    errorsRecord: errors,
  };
}

type ErrorData = string | null;
type Errors = Record<string, ErrorData>;