import Input from "@components/Input";
import type { ModalElementProps } from "./Element";
import type { ModalElementBase, ModalInput } from "@modals/ModalBuilder";
import { useEffect } from "react";

function InputElement({ updateState, states, errors, id, data, modalData }: ModalElementProps) {
  const inputData = data as ModalElementBase<ModalInput>;
  
  function handleChange(event: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const value = event.target.value;
    const updated = states.set(id, "inputs", value);

    if (value == inputData.defaultValue) {
      errors.set(inputData.id, `${inputData.defaultValue} is already the original value.`);
      updateState(updated);
      return;
    }

    if (value.trim() == "") {
      errors.set(inputData.id, `Please fill out the '${inputData.id}' field.`);
      updateState(updated);
      return;
    }

    if (inputData.regex && !inputData.regex.test(value)) {
      errors.set(inputData.id, modalData.getErrorMessage(inputData.id));
      updateState(updated);
      return;
    }

    errors.remove(inputData.id);
    updateState(updated);
  }

  useEffect(() => {
    if (inputData.defaultValue === undefined) return;
    const updated = states.set(id, "inputs", inputData.defaultValue);
    updateState(updated);
  }, [id, inputData.defaultValue, states, updateState]);

  return (
    <Input onChange={handleChange} placeholder={inputData.placeholder} type={inputData.input} defaultValue={inputData.defaultValue} />
  );
}

export default InputElement;