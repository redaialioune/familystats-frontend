import Text from "@components/Text";
import { createPortal } from "react-dom";

export function InputModal() {
  const modalNode = (
    <div className="bg-neutral pl-2 pt-2 w-[80%] h-[90%] rounded-md outline-1 outline-primary shadow-lg">
      <Text className="font-bold text-3xl">Title</Text>
      <hr className="mt-1 mr-2 text-zinc-500" />
      <div className="flex flex-col h-[90%] overflow-y-auto scrollbar-thumb-accent">
      </div>
    </div>
  );

  return createPortal((
    <div className="flex fixed bg-black/50 justify-center items-center inset-0 z-100">
      {modalNode}
    </div>
  ), document.body);
}

export default InputModal;