import Button from "@components/Button";
import Text from "@components/Text";
import type { ModalOptions } from "./ModalBuilder";
import { createRoot } from "react-dom/client";

type InputModalProps = {
  options: ModalOptions,
  onClose: () => void
}

type ModalShowResult = InputModalData[] | undefined;
type InputModalData = {
  key: string;
  value: string;
};

function InputModal({ options, onClose }: InputModalProps) {
  return (
    <div className="bg-neutral pl-2 pt-2 w-[80%] h-[90%] rounded-md outline-1 outline-primary shadow-lg">
      <Text className="font-bold text-3xl">{options.title}</Text>
      <hr className="mt-2 mb-1 mr-2 text-zinc-500" />
      <div className="flex flex-col h-[82%] overflow-y-auto scrollbar-thumb-accent pl-1 pr-2">
        <Text>Content...</Text>
      </div>
      <div className="flex flex-row space-x-2 justify-end mr-5">
        <Button onClick={onClose} disabled style="accent" className="w-25 h-10">Continue</Button>
        <Button onClick={onClose} style="dotted" className="w-25 h-10 scale-95">Close</Button>
      </div>
    </div>
  );
}

function show(options: ModalOptions, resolve: (value: ModalShowResult) => void) {
  const container = document.body.appendChild(document.createElement("div"));
  const root = createRoot(container);
  const onClose = () => {
    root.unmount();
    container.remove();
    resolve(undefined);
  };

  root.render(
    <div className="flex fixed bg-black/50 justify-center items-center inset-0 z-100">
      <InputModal options={options} onClose={onClose} />
    </div>
  );
};

InputModal.show = (options: ModalOptions): Promise<ModalShowResult> => {
  return new Promise((resolve) => {
    return show(options, resolve);
  });
};

export default InputModal;