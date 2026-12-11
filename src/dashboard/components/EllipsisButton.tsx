import type { Member } from "@core/member";
import type { RemoveMemberFn } from "@dashboard/types";
import Button from "@components/Button";
import ContextMenu from "@dashboard/context-menu/ContextMenu";

function EllipsisButton({ member, onRemove }: { member: Member, onRemove: RemoveMemberFn }) {
  function onClick() {
    console.log("click");
  }

  return (
    <div className="flex flex-col items-end md:items-center">
      <Button onClick={onClick} className="w-5 h-5 flex flex-col">...</Button>
      <ContextMenu className="ml-2 md:ml-0 mt-7" />
    </div>
  );
}

export default EllipsisButton;