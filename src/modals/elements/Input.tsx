import Input from "@components/Input";
import type { ModalElementProps } from "./Element";
import type { ModalElementBase, ModalInput } from "@modals/ModalBuilder";

function InputElement({ states, data }: ModalElementProps) {
  const input = data as ModalElementBase<ModalInput>;
  function handleChange(event: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const value = event.target.value;
    states.set(input.id, value);

    if (value.trim() == "") {
      console.log("im empty");
      // TODO: create a new field called "name" for all modal elements
      states.pushError(input.id, `Please fill out the '${input.id}' field.`);
      return;
    }

    states.removeError(input.id);
  }

  return (
    <Input onChange={handleChange} placeholder={input.placeholder} type={input.input} defaultValue={input.defaultValue} />
  );
}

export default InputElement;