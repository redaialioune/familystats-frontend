import { useState } from "react";

type ModalStateKeys = keyof ModalStates;
type ModalStateType = string | number;
export type ModalStates = {
  inputs: Record<string, string>;
  sliders: Record<string, number>;
}

export type UseModalStateReturnType = {
  set: (id: string, type: keyof ModalStates, data: ModalStateType) => ModalStates;
  length: (updatedStates: ModalStates) => number;
  data: ModalStates
}

export function useModalState(): UseModalStateReturnType {
  const [states, setStates] = useState<ModalStates>({
    inputs: {},
    sliders: {}
  });

  function length(updatedStates: ModalStates): number {
    let total: number = 0;
    for (const x of Object.values(updatedStates)) {
      total += Object.values(x).length;
    }

    return total;
  }

  function set(id: string, type: ModalStateKeys, data: ModalStateType): ModalStates {
    const newChild = {
      ...states[type],
      [id]: data
    };

    const newStates = {
      ...states,
      [type]: newChild
    };

    setStates(newStates);
    return newStates;
  }

  return {
    data: states,
    set,
    length,
  };
}