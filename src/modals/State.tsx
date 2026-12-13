import type { ErrorManager } from "@helpers/Error";
import { useState } from "react";
import { ModalDataMap } from "./ModalDataMap";

export type UseModalStateReturnType = {
  set: (id: string, data: unknown) => void;
  length: (updatedStates: ModalDataMap) => number;
  pushError: (id: string, data: string) => void;
  removeError: (id: string) => void;
  data: ModalDataMap;
}

type UseModalStateParams = {
  onUpdate: (data: ModalDataMap) => void;
  errorMgr: ErrorManager;
}

export function useModalState({ onUpdate, errorMgr }: UseModalStateParams): UseModalStateReturnType {
  const [states, setStates] = useState<ModalDataMap>(new Map());

  function length(updatedStates: ModalDataMap): number {
    return updatedStates.size;
  }

  function set(id: string, data: unknown) {
    const updatedStates = new ModalDataMap(states);
    updatedStates.set(id, data);
    setStates(updatedStates);
    onUpdate(updatedStates);
  }

  function pushError(id: string, data: string) {
    errorMgr.set(id, data);
    onUpdate(states);
  }

  function removeError(id: string) {
    if (!errorMgr.hasErrorsForId(id)) return;
    errorMgr.remove(id);
    onUpdate(states);
  }

  return {
    data: states,
    set,
    pushError,
    removeError,
    length
  };
}