import { useRef, useState } from "react";
import Button from "./Button";
import Subtext from "@components/Subtext";

type SliderProps = {
  max: number;
  min: number;
  onChange: (value: number) => void;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

// TODO: use twMerge for classNames
function Slider({ max, min, onChange }: SliderProps) {
  const [value, setValue] = useState(min);
  const [fillWidth, setFillWidth] = useState(1.2);
  const container: React.RefObject<HTMLDivElement | null> = useRef(null);

  // TODO: add a way to also use an input field instead of a slider when inputing
  // mischief deduction
  function changeValue(percentage: number) {
    const clamped = clamp(percentage, 0, 100);
    const newValue = (clamped / 100) * max;
    setValue(clamp(newValue, min, max));
    setFillWidth(clamp(percentage, 1.2, 100));
    onChange(newValue);
  }

  function handleDrag(e: React.DragEvent<HTMLButtonElement>) {
    if (e.clientX == 0) return;
    if (container.current == null) return;
    const rect = container.current.getBoundingClientRect();
    const relativeX = e.clientX - rect.left;
    const percentage = (relativeX / rect.width) * 100;
    changeValue(percentage);
  }

  return (
    <div className="flex flex-col">
      <div>
        <Subtext>Value: {Math.round(value * 100) / 100}</Subtext>
      </div>
      <div ref={container} className="w-full h-2 bg-background rounded-lg">
        <div style={{ width: `${fillWidth}%` }} className="flex justify-end items-center h-full bg-black dark:bg-white rounded-lg">
          <Button draggable onDrag={handleDrag} className="transition-transform w-3 h-3 hover:scale-125 ring-primary hover:ring-3 drop-shadow-2xl shadow-2xl rounded-4xl bg-black dark:bg-white" />
        </div>
      </div>
    </div>
  );
};

export default Slider;