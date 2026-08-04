import Button from "@components/Button";
import { createRoot } from "react-dom/client";
import ContextMenu from "./ContextMenu";
import type { Member } from "@core/member";

function EllipsisButton({ member }: { member: Member }) {
  function onClick() {
    const container = document.body.appendChild(document.createElement("div"));
    const root = createRoot(container);
    const onClose = () => {
      root.unmount();
      container.remove();
    };

    root.render(
      <div className="flex fixed bg-black/50 justify-center items-center inset-0 z-100">
        <ContextMenu member={member} onClose={onClose} />
      </div>
    );
  }

  return (
    <Button onClick={onClick} className="w-5 h-5">...</Button>
  );
}

export default EllipsisButton;