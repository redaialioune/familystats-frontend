import type { Member } from "@core/member";
import type { RemoveMemberFn } from "@dashboard/types";
import Button from "@components/Button";
import ContextMenu from "@dashboard/context-menu/ContextMenu";
import ContextMenuButton from "@dashboard/context-menu/ContextMenuButton";
import { faEdit, faEye, faTrashCan } from "@fortawesome/free-regular-svg-icons";

function EllipsisButton({ member, onRemove }: { member: Member, onRemove: RemoveMemberFn }) {
  function onClick() {
    console.log("click");
  }

  return (
    <div className="flex flex-col items-end md:items-center">
      <Button onClick={onClick} className="w-5 h-5 flex flex-col">...</Button>
      <ContextMenu className="ml-100 md:ml-0 mt-7">
        <ContextMenuButton icon={faEdit} text="Edit" />
        <ContextMenuButton icon={faEye} text="View Mischiefs" />
        <ContextMenuButton icon={faTrashCan} text="Delete" style="red" />
      </ContextMenu>
    </div>
  );
}

export default EllipsisButton;