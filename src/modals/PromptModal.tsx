import Button from "@components/Button";
import Text from "@components/Text";
import type { ModalData } from "./ModalBuilder";
import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { useModalState, type ModalStates } from "./State";
import { ErrorManager } from "@helpers/Error";
import Element from "./elements/Element";

export type PromptModalProps = {
  modalData: ModalData,
  onClose: (data?: ModalStates) => void
}

function PromptModal({ modalData, onClose }: PromptModalProps) {
  const [disabled, setDisabled] = useState(true);
  const states = useModalState();
  const errors = ErrorManager.getClass("PromptModal");
  const [errorText, setErrorText] = useState<string>();

  function getDisableState(updatedStates: ModalStates): boolean {
    if (states.length(updatedStates) != modalData.content.length) return true;
    if (errors.hasErrors()) return true;
    return false;
  }

  function updateState(updatedStates: ModalStates) {
    const shouldDisable = getDisableState(updatedStates);
    setErrorText(errors.getCurrent());
    setDisabled(shouldDisable);
  }

  function onContinueClick() {
    onClose(states.data);
  }

  useEffect(() => {
    document.addEventListener("keydown", (e) => {
      if (e.key != "Escape") return;
      onClose();
    });

    ErrorManager.reset("PromptModal");
  }, [onClose]);

  return (
    <div className="bg-neutral pl-2 pt-2 w-[80%] h-[91%] rounded-md outline-1 outline-primary shadow-lg">
      <Text className="font-bold text-2xl">{modalData.title}</Text>
      <hr className="mt-2 mb-1 mr-2 text-zinc-500" />
      <div className="flex flex-col h-[82%] overflow-y-auto scrollbar-thumb-accent pl-1 pr-2 space-y-2">
        {modalData.content.map((data) => (
          <Element
            key={data.id}
            updateState={updateState}
            errors={errors}
            id={data.id}
            data={data}
            states={states}
            type={data.type}
            modalData={modalData}
          />
        ))}
        <span className="text-red-500 mt-1.5">{errorText}</span>
      </div>
      <div className="flex flex-row space-x-2 justify-end mr-2 mt-1">
         <Button style="accent" className="w-25 h-10" onClick={onContinueClick} disabled={disabled}>Continue</Button>
        <Button style="dotted" className="w-25 h-10 scale-95" onClick={() => onClose()}>Cancel</Button>
      </div>
    </div>
  );
}

function show(modalData: ModalData, resolve: (value?: ModalStates) => void) {
  const container = document.body.appendChild(document.createElement("div"));
  const root = createRoot(container);
  const onClose = (values?: ModalStates) => {
    root.unmount();
    container.remove();
    resolve(values);
  };

  root.render(
    <div className="flex fixed bg-black/50 justify-center items-center inset-0 z-100">
      <PromptModal modalData={modalData} onClose={onClose} />
    </div>
  );
};

PromptModal.show = (modalData: ModalData): Promise<ModalStates | undefined> => {
  return new Promise((resolve) => {
    return show(modalData, resolve);
  });
};

export default PromptModal;