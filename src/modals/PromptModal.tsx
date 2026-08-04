import Button from "@components/Button";
import Text from "@components/Text";
import Input from "@components/Input";
import Subtext from "@components/Subtext";
import type { ModalElement, ModalElementBase, ModalInput, ModalOptions } from "./ModalBuilder";
import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import { useError } from "./helpers/Error";

type ModalValue = string;
type ModalValues = Record<string, ModalValue>;

type PromptModalProps = {
  options: ModalOptions,
  onClose: (data?: ModalShowResult) => void
}

export type ModalShowResult = Record<string, string> | undefined;
type PromptModalElementProps = {
  options: ModalElementBase<ModalInput>;
  onChange: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
}

function PromptModalElement({ options, onChange }: PromptModalElementProps) {
  return (
    <div className="flex flex-col space-y-1">
      <Subtext>{options.description}</Subtext>
      <Input onChange={onChange} placeholder={options.placeholder} type={options.input} />
    </div>
  );
}

function PromptModal({ options, onClose }: PromptModalProps) {
  const [states, setStates] = useState<ModalValues>({});
  const [disabled, setDisabled] = useState(true);
  const errors = useError(options);

  function getElementById(id: string): ModalElement {
    const data = options.content.find(x => x.id == id);
    if (!data) {
      throw new Error("what");
    }

    return data;
  }

  function setState(id: string, data: ModalValue): ModalValues {
    const obj = {
      ...states,
      [id]: data
    };

    setStates(obj);
    return obj;
  }

  function getDisableState(updatedValues: ModalValues): boolean {
    if (Object.keys(updatedValues).length != options.content.length) return true;
    if (errors.hasErrors()) return true;
    for (const value of Object.values(updatedValues)) {
      if (value.length < 4) return true;
    }

    return false;
  }

  function handleInputChange(data: ModalElementBase<ModalInput>, value: string) {
    if (!data.regex || data.regex.test(value)) {
      errors.remove(data.id);
      return;
    }

    errors.set(data.id);
  }

  function handleChange(id: string, event: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const data = getElementById(id);
    const updated = setState(id, event.target.value);

    if (data.type == "input") {
      handleInputChange(data, event.target.value);
    }

    const shouldDisable = getDisableState(updated);
    setDisabled(shouldDisable);
  }

  function onContinueClick() {
    onClose(states);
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
        {options.content.filter(x => x.type == "input").map((data, id) => (
          <PromptModalElement 
            key={id}
            options={data}
            onChange={(e) => handleChange(data.id, e)} 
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

function show(options: ModalOptions, resolve: (value: ModalShowResult) => void) {
  const container = document.body.appendChild(document.createElement("div"));
  const root = createRoot(container);
  const onClose = (values: ModalShowResult) => {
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

PromptModal.show = (options: ModalOptions): Promise<ModalShowResult> => {
  return new Promise((resolve) => {
    return show(options, resolve);
  });
};

export default PromptModal;