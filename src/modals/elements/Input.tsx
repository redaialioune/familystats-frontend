import Input from "@components/Input";
import Subtext from "@components/Subtext";
import type { ModalElementProps } from "./Element";

function InputElement({ updateDisableState, states, errors, id, data }: ModalElementProps) {
  function handleChange(event: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const updated = states.set(id, "inputs", event.target.value);
    if (data.regex && !data.regex.test(event.target.value)) {
      errors.set(data.id);
      return;
    }

    errors.remove(data.id);
    updateDisableState(updated);
  }

  return (
    <div className="flex flex-col space-y-1">
      <Subtext>{data.description}</Subtext>
      <Input onChange={handleChange} placeholder={data.placeholder} type={data.input} />
    </div>
  );
}

export default InputElement;