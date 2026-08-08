import Button from "./Button";

type SliderProps = {
  className?: string;
  max: number;
  min: number;
  onChange?: (ev: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => void;
};

// TODO: use twMerge for classNames
function Slider({ className, max, min, onChange }: SliderProps) {
  return (
    <div className="w-full h-3 bg-background rounded-lg">
      <div className="flex justify-end items-center w-full h-full bg-black dark:bg-white rounded-lg">
        <Button className="transition-transform w-4 h-4 hover:scale-125 ring-primary hover:ring-3 drop-shadow-2xl shadow-2xl rounded-4xl bg-black dark:bg-white"></Button>
      </div>
    </div>
  );
};

export default Slider;