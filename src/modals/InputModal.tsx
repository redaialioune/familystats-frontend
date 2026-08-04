import Button from "@components/Button";
import Text from "@components/Text";
import Input from "@components/Input";
import Subtext from "@components/Subtext";
import type { ModalInput, ModalOptions } from "./ModalBuilder";
import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";

type InputModalProps = {
  options: ModalOptions,
  onClose: (data?: ModalShowResult) => void
}

export type ModalShowResult = Record<string, string> | undefined;
type InputModalElementProps = {
  options: ModalInput;
  onChange: React.ChangeEventHandler<HTMLInputElement, HTMLInputElement>;
}

function InputModalElement({ options, onChange }: InputModalElementProps) {
  return (
    <div className="flex flex-col">
      <Subtext>{options.description}</Subtext>
      <Input onChange={onChange} placeholder={options.placeholder} type={options.inputType} />
    </div>
  );
}

function InputModal({ options, onClose }: InputModalProps) {
  const inputElements = options.content.filter(x => x.type == "input");
  const [values, setValues] = useState<string[]>([]);
  const [disabled, setDisabled] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  function removeError(id: number) {
    const err = [...errors];
    err[id] = "";
    setErrors(err);
  }

  function addError(id: number, msg: string) {
    const err = [...errors];
    err[id] = msg;
    setErrors(err);
  }

  function getCurrentError(): string {
    const data = errors.filter(x => x != "");
    console.log(data);
    if (data.length < 1) {
      return "";
    }

    return `ⓘ ${data[0]}`;
  }

  function hasErrors(): boolean {
    return errors.some(x => x != "");
  }

  function getDisableState(updatedValues: string[]): boolean {
    if (updatedValues.length != inputElements.length) return true;
    if (hasErrors()) return true;
    for (const value of updatedValues) {
      if (value.length < 4) return true;
    }

    return false;
  }

  function handleChange(id: number, event: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const updated = [...values];
    const data = inputElements[id];
    updated[id] = event.target.value;
    setValues(updated);

    if (data.regex && !data.regex.test(event.target.value)) {
      const message = options.errorMessages.find(x => x.id == data.id)?.message;
      addError(id, message ?? `Input with the id '${data.id}' has an error.`);
      return;
    }

    const shouldDisable = getDisableState(updated);
    removeError(id);
    setDisabled(shouldDisable);
  }

  function onContinueClick() {
    const result: ModalShowResult = {};
    for (let i = 0; i < values.length; i++) {
      const value = values[i];
      const key = inputElements[i].id;
      result[key] = value;
    }
    onClose(result);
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
        {inputElements.map((options, id) => (
          <InputModalElement 
            key={id}
            options={options}
            onChange={(e) => handleChange(id, e)} 
          />
        ))}
        <span className="text-red-500 mt-1.5">{getCurrentError()}</span>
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
      <InputModal options={options} onClose={onClose} />
    </div>
  );
};

InputModal.show = (options: ModalOptions): Promise<ModalShowResult> => {
  return new Promise((resolve) => {
    return show(options, resolve);
  });
};

export default InputModal;