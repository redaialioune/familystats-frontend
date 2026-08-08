import Input from "@components/Input";
import type { ModalElementProps } from "./Element";
import type { ModalElementBase, ModalInput } from "@modals/ModalBuilder";

function InputElement({ updateDisableState, states, errors, id, data }: ModalElementProps) {
  const input = data as ModalElementBase<ModalInput>;
  
  function handleChange(event: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const updated = states.set(id, "inputs", event.target.value);
    if (input.regex && !input.regex.test(event.target.value)) {
      errors.set(input.id);
      return;
    }

    errors.remove(input.id);
    updateDisableState(updated);
  }

  return (
    <Input onChange={handleChange} placeholder={input.placeholder} type={input.input} />
  );
}

export default InputElement;