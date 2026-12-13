import type { ModalElementProps } from "./Element";
import type { ModalElementBase, ModalTextArea } from "@modals/ModalBuilder";
import TextArea from "@components/TextArea";

function TextAreaElement({ states, id, data }: ModalElementProps) {
  const inputData = data as ModalElementBase<ModalTextArea>;
  function handleChange(event: React.ChangeEvent<HTMLTextAreaElement, HTMLTextAreaElement>) {
    const value = event.target.value;
    states.set(id, value);
    if (value.trim() == "") {
      states.pushError(inputData.id, `Please fill out the '${inputData.id}' field.`);
      return;
    }

    states.removeError(inputData.id);
  }

  return (
    <TextArea onChange={handleChange} placeholder={inputData.placeholder} />
  );
}

export default TextAreaElement;