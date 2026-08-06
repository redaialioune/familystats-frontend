import Button from "@components/Button";
import Text from "@components/Text";
import type { ModalOptions } from "./ModalBuilder";
import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { useError } from "./helpers/Error";
import { useModalState, type ModalStates } from "./helpers/State";
import InputElement from "./elements/Input";

export type PromptModalProps = {
  options: ModalOptions,
  onClose: (data?: ModalStates) => void
}

function PromptModal({ options, onClose }: PromptModalProps) {
  const [disabled, setDisabled] = useState(true);
  const states = useModalState();
  const errors = useError(options);

  function getDisableState(updatedStates: ModalStates): boolean {
    if (states.length(updatedStates) != options.content.length) return true;
    if (errors.hasErrors()) return true;
    // TODO: make a "check" which is a function, and a parameter in ModalBuilder
    /* 
    for (const value of Object.values(updatedValues)) {
      if (value.length < 4) return true;
    }
    */

    return false;
  }

  function updateDisableState(updatedStates: ModalStates) {
    const shouldDisable = getDisableState(updatedStates);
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
  }, [onClose]);

  return (
    <div className="bg-neutral pl-2 pt-2 w-[80%] h-[91%] rounded-md outline-1 outline-primary shadow-lg">
      <Text className="font-bold text-2xl">{options.title}</Text>
      <hr className="mt-2 mb-1 mr-2 text-zinc-500" />
      <div className="flex flex-col h-[82%] overflow-y-auto scrollbar-thumb-accent pl-1 pr-2 space-y-2">
        {options.content.filter(x => x.type == "input").map((data) => (
          <InputElement
            key={data.id}
            updateDisableState={updateDisableState}
            errors={errors}
            id={data.id}
            data={data}
            states={states}
          />
        ))}
        <span className="text-red-500 mt-1.5">{errors.getCurrent()}</span>
      </div>
      <div className="flex flex-row space-x-2 justify-end mr-2 mt-1">
         <Button style="accent" className="w-25 h-10" onClick={onContinueClick} disabled={disabled}>Continue</Button>
        <Button style="dotted" className="w-25 h-10 scale-95" onClick={() => onClose()}>Cancel</Button>
      </div>
    </div>
  );
}

function show(options: ModalOptions, resolve: (value?: ModalStates) => void) {
  const container = document.body.appendChild(document.createElement("div"));
  const root = createRoot(container);
  const onClose = (values?: ModalStates) => {
    root.unmount();
    container.remove();
    resolve(values);
  };

  root.render(
    <div className="flex fixed bg-black/50 justify-center items-center inset-0 z-100">
      <PromptModal options={options} onClose={onClose} />
    </div>
  );
};

PromptModal.show = (options: ModalOptions): Promise<ModalStates | undefined> => {
  return new Promise((resolve) => {
    return show(options, resolve);
  });
};

export default PromptModal;