import type { UseErrorReturnType } from "@modals/helpers/Error";
import type { ModalStates, UseModalStateReturnType } from "@modals/helpers/State";
import type { ModalElementBase, ModalInput } from "@modals/ModalBuilder";

export type ModalElementProps = {
  updateDisableState: (updatedStates: ModalStates) => void;
  states: UseModalStateReturnType;
  errors: UseErrorReturnType;
  data: ModalElementBase<ModalInput>;
  id: string;
}

function Element(props: ModalElementProps) {

}

export default Element;