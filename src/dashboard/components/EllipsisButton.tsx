import type { Member } from "@core/member";
import type { RemoveMemberFn } from "@dashboard/types";
import { faEdit, faEye, faTrashCan } from "@fortawesome/free-regular-svg-icons";
import { useRef } from "react";
import { showContextMenu } from "@dashboard/context-menu/logic";
import Button from "@components/Button";
import ContextMenu from "@dashboard/context-menu/ContextMenu";
import ContextMenuButton from "@dashboard/context-menu/ContextMenuButton";

function EllipsisButton({ member, onRemove }: { member: Member, onRemove: RemoveMemberFn }) {
  const ctxMenu = useRef<HTMLDivElement>(null);
  return (
    <div className="flex flex-col items-end md:items-center">
      <Button onMouseDown={(e) => e.preventDefault()} onClick={() => showContextMenu(ctxMenu)} className="w-5 h-5 flex flex-col">...</Button>
      <ContextMenu ref={ctxMenu} className="ml-100 md:ml-0 mt-7">
        <ContextMenuButton icon={faEdit} text="Edit" />
        <ContextMenuButton icon={faEye} text="View Mischiefs" />
        <ContextMenuButton icon={faTrashCan} text="Delete" style="red" />
      </ContextMenu>
    </div>
  );
}

export default EllipsisButton;