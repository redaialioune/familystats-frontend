import { useEffect } from "react";
import Button from "@components/Button";
import Text from "@components/Text";
import EditIcon from "@dashboard/icons/EditIcon";
import type { Member } from "@core/member";

type ActionType = "Edit" | "Delete";

function ContextMenu({ onClose, member }: { onClose: () => void, member: Member }) {
  useEffect(() => {
    document.addEventListener("keydown", (e) => {
      if (e.key != "Escape") return;
      onClose();
    });
  }, [onClose]);

  return (
    <div className="flex flex-col w-100 h-auto p-2 rounded-md bg-neutral space-y-2">
      <div>
        <Text className="font-bold text-2xl">{member.firstName} {member.familyName}</Text>
        <hr className="mt-2 mb-1 mr-2 text-zinc-500" />
      </div>
      <div className="flex flex-col space-y-2">
        <ContextMenuButton action="Edit" member={member} />
        <ContextMenuButton action="Delete" member={member} />
      </div>
    </div>
  );
}

function ContextMenuButton({ action, member }: { action: ActionType, member: Member }) {
  function contextClick() {
    if (action == "Edit") {
      document.location.href = `/dashboard/${member.id}/settings`;
      return;
    }
  }

  return (
    <Button onClick={contextClick} className="w-full flex flex-row bg-background rounded-md p-2 outline-1 outline-primary">
      <EditIcon />
      <Text>{action}</Text>
    </Button>
  );
}

export default ContextMenu;