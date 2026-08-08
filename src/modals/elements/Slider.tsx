import Slider from "@components/Slider";
import type { ModalElementProps } from "./Element";
import type { ModalElementBase, ModalSlider } from "@modals/ModalBuilder";

function SliderElement({ updateDisableState, states, errors, id, data }: ModalElementProps) {
  const slider = data as ModalElementBase<ModalSlider>;
  
  function handleChange(event: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const value = Number.parseInt(event.target.value, 10);
    const updated = states.set(id, "sliders", value);
    errors.remove(slider.id);
    updateDisableState(updated);
  }

  return (
    <Slider onChange={handleChange} max={slider.max} min={slider.min} />
  );
}

export default SliderElement;