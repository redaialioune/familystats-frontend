import type { Member } from "@core/member";
import type { RemoveMemberFn } from "@dashboard/types";
import Button from "@components/Button";
import { createRoot } from "react-dom/client";
import ContextMenu from "./ContextMenu";

function EllipsisButton({ member, onRemove }: { member: Member, onRemove: RemoveMemberFn }) {
  function onClick() {
    const container = document.body.appendChild(document.createElement("div"));
    const root = createRoot(container);
    const onClose = () => {
      root.unmount();
      container.remove();
    };

    root.render(
      <div className="flex fixed bg-black/50 justify-center items-center inset-0 z-100">
        <ContextMenu member={member} onClose={onClose} onRemove={onRemove} />
      </div>
    );
  }

  return (
    <Button onClick={onClick} className="w-5 h-5">...</Button>
  );
}

export default EllipsisButton;