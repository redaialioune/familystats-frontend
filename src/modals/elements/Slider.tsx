import Slider from "@components/Slider";
import type { ModalElementProps } from "./Element";
import type { ModalElementBase, ModalSlider } from "@modals/ModalBuilder";
import { useEffect } from "react";

function SliderElement({ updateState, states, errors, id, data }: ModalElementProps) {
  const slider = data as ModalElementBase<ModalSlider>;
  
  function handleChange(value: number) {
    const updated = states.set(id, "sliders", value);
    errors.remove(slider.id);
    updateState(updated);
  }

  useEffect(() => {
    updateState(states.set(id, "sliders", slider.min));
  }, [id, updateState, states, slider.min]);

  return (
    <Slider onChange={handleChange} max={slider.max} min={slider.min} />
  );
}

export default SliderElement;