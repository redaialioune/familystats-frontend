import Input from "@components/Input";
import type { ModalElementProps } from "./Element";
import type { ModalElementBase, ModalInput } from "@modals/ModalBuilder";

function InputElement({ states, id, data }: ModalElementProps) {
  const inputData = data as ModalElementBase<ModalInput>;
  function handleChange(event: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const value = event.target.value;
    states.set(id, value);

    if (value.trim() == "") {
      // TODO: create a new field called "name" for all modal elements
      states.pushError(inputData.id, `Please fill out the '${inputData.id}' field.`);
      return;
    }

    states.removeError(inputData.id);
  }

  return (
    <Input onChange={handleChange} placeholder={inputData.placeholder} type={inputData.input} defaultValue={inputData.defaultValue} />
  );
}

export default InputElement;