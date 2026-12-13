import Button from "@components/Button";
import Text from "@components/Text";
import type { ModalData } from "./ModalBuilder";
import { createRoot } from "react-dom/client";
import { useEffect, useRef, useState } from "react";
import { useModalState } from "./State";
import { ErrorManager } from "@helpers/Error";
import Element from "./elements/Element";
import type { ModalDataMap } from "./ModalDataMap";

export type PromptModalProps = {
  modalData: ModalData,
  onClose: (data?: ModalDataMap) => void
}

function PromptModal({ modalData, onClose }: PromptModalProps) {
  const [errorText, setErrorText] = useState<string>();
  const errors = ErrorManager.getClass("PromptModal");
  const states = useModalState({
    onUpdate: onStateUpdate,
    errorMgr: errors
  });
  
  const continueBtn = useRef<HTMLButtonElement>(null);
  const statesRef = useRef(states);

  function getDisableState(updatedStates: ModalDataMap): boolean {
    if (states.length(updatedStates) != modalData.content.length) return true;
    if (errors.hasErrors()) return true;
    return false;
  }

  function onStateUpdate(updatedStates: ModalDataMap) {
    if (continueBtn.current === null) return;
    continueBtn.current.disabled = getDisableState(updatedStates);
    setErrorText(errors.getCurrent());
  }

  useEffect(() => {
    statesRef.current = states;
  }, [states]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (continueBtn.current === null) return;
      if (e.key == "Enter" && !continueBtn.current.disabled) {
        onClose(statesRef.current.data);
        return;
      }

      if (e.key != "Escape") return;
      onClose();
    }

    if (document.activeElement !== null && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    document.addEventListener("keydown", handleKeyDown);
    ErrorManager.reset("PromptModal");

    // for some reason this works instead of setting initial disabled field to true...
    // pog react moment
    if (continueBtn.current === null) return;
    continueBtn.current.disabled = true;
  }, [onClose]);

  return (
    <div className="bg-neutral pl-2 pt-2 w-[90%] md:w-[50%] h-auto rounded-md outline-1 outline-primary shadow-lg">
      <Text className="font-bold text-2xl">{modalData.title}</Text>
      <hr className="mt-2 mb-1 mr-2 text-zinc-500" />
      <div className="flex flex-col h-[82%] overflow-y-auto scrollbar-thumb-accent pl-1 pr-2 space-y-2">
        {modalData.content.map((data) => (
          <Element
            key={data.id}
            data={data}
            states={states}
            type={data.type}
          />
        ))}
        <span className="text-red-500 mt-1.5">{errorText}</span>
      </div>
      <div className="flex flex-row space-x-2 justify-end mr-2 mt-1 mb-3">
        <Button style="accent" className="w-25 h-10" onClick={() => onClose(states.data)} ref={continueBtn}>Continue</Button>
        <Button style="accent" className="w-25 h-10" onClick={() => onClose()}>Cancel</Button>
      </div>
    </div>
  );
}

function show(modalData: ModalData, resolve: (value?: ModalDataMap) => void) {
  const container = document.body.appendChild(document.createElement("div"));
  const root = createRoot(container);
  const onClose = (values?: ModalDataMap) => {
    // i don't know why but this makes it work for some reason
    // oh well if it works it works
    ErrorManager.reset("PromptModal");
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

PromptModal.show = (modalData: ModalData): Promise<ModalDataMap | undefined> => {
  return new Promise((resolve) => {
    return show(modalData, resolve);
  });
};

export default PromptModal;