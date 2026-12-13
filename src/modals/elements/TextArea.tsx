import type { ModalElementProps } from "./Element";
import type { ModalElementBase, ModalTextArea } from "@modals/ModalBuilder";
import TextArea from "@components/TextArea";

function TextAreaElement({ states, data }: ModalElementProps) {
  const textArea = data as ModalElementBase<ModalTextArea>;
  function handleChange(event: React.ChangeEvent<HTMLTextAreaElement, HTMLTextAreaElement>) {
    const value = event.target.value;
    states.set(textArea.id, value);
    if (value.trim() == "") {
      states.pushError(textArea.id, `Please fill out the '${textArea.name}' field.`);
      return;
    }

    states.removeError(textArea.id);
  }

  return (
    <TextArea onChange={handleChange} placeholder={textArea.placeholder} defaultValue={textArea.defaultValue} />
  );
}

export default TextAreaElement;