import type { ModalElementProps } from "./Element";
import type { ModalElementBase, ModalTextArea } from "@modals/ModalBuilder";
import TextArea from "@components/Textarea";

function TextAreaElement({ updateState, states, errors, id, data }: ModalElementProps) {
  const textareaData = data as ModalElementBase<ModalTextArea>;
  
  function handleChange(event: React.ChangeEvent<HTMLTextAreaElement, HTMLTextAreaElement>) {
    const value = event.target.value;
    const updated = states.set(id, "inputs", value);

    if (value.trim() == "") {
      errors.set(textareaData.id, `Please fill out the '${textareaData.id}' field.`);
      updateState(updated);
      return;
    }
    errors.remove(textareaData.id);
    updateState(updated);
  }

  return (
    <TextArea className="min-h-5 h-10 overflow-scroll" onChange={handleChange} placeholder={textareaData.placeholder} />
  );
}

export default TextAreaElement;