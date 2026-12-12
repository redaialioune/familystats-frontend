import type { Member } from "@core/member";
import type { RemoveMemberFn } from "@dashboard/types";
import { faEdit, faEye, faTrashCan } from "@fortawesome/free-regular-svg-icons";
import { useRef } from "react";
import { baseClick, showContextMenu } from "@dashboard/context-menu/logic";
import Button from "@components/Button";
import ContextMenu from "@dashboard/context-menu/ContextMenu";
import ContextMenuButton from "@dashboard/context-menu/ContextMenuButton";
import { API } from "@api";

function EllipsisButton({ member, onRemove }: { member: Member, onRemove: RemoveMemberFn }) {
  const ctxMenu = useRef<HTMLDivElement>(null);
  function onEditClick() {
    if (!baseClick(ctxMenu)) return;
    document.location.href = `/dashboard/${member.id}/settings`;
    return;
  }

  function onViewMischiefsClick() {
    if (!baseClick(ctxMenu)) return;
    document.location.href = `/dashboard/${member.id}/mischiefs`;
  }

  async function onDeleteClick() {
    if (!baseClick(ctxMenu)) return;
    const resp = await API.members.delete(member.id);
    if (resp.status == "error") return; // this is basically 0% chance unless some weird bug happens
    onRemove(member.id);
  }
  
  return (
    <div className="flex flex-col items-end md:items-center">
      <Button onMouseDown={(e) => e.preventDefault()} onClick={() => showContextMenu(ctxMenu)} className="w-5 h-5 flex flex-col">...</Button>
      <ContextMenu ref={ctxMenu} className="ml-100 md:ml-0 mt-7">
        <ContextMenuButton icon={faEdit} text="Edit" onClick={onEditClick} />
        <ContextMenuButton icon={faEye} text="View Mischiefs" onClick={onViewMischiefsClick} />
        <ContextMenuButton icon={faTrashCan} text="Delete" style="red" onClick={onDeleteClick} />
      </ContextMenu>
    </div>
  );
}

export default EllipsisButton;