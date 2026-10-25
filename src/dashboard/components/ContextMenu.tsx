import type { Member } from "@core/member";
import type { RemoveMemberFn } from "@dashboard/types";
import { useEffect, useRef, useState } from "react";
import { API } from "@api";
import Button from "@components/Button";
import Text from "@components/Text";
import EditIcon from "@dashboard/icons/EditIcon";
import DeleteIcon from "@dashboard/icons/DeleteIcon";
import EyeIcon from "@dashboard/icons/EyeIcon";

type ActionType = "Edit" | "Delete" | "View Mischiefs";
type ContextMenuProps = {
  onClose: () => void,
  member: Member,
  onRemove: RemoveMemberFn
}

type ContextMenuButtonProps = ContextMenuProps & {
  action: ActionType,
  setDisabled: React.Dispatch<React.SetStateAction<boolean>>
}

function ContextMenu({ onClose, member, onRemove }: ContextMenuProps) {
  const [disabled, setDisabled] = useState(false);
  const disabledRef = useRef(disabled);

  useEffect(() => {
    disabledRef.current = disabled;
  }, [disabled]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (disabledRef.current) return;
      if (e.key != "Escape") return;
      onClose();
    }

    if (document.activeElement !== null && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    document.addEventListener("keydown", handleKeyDown);
  });

  return (
    <div className="flex flex-col w-100 h-auto p-2 rounded-md bg-neutral space-y-2 outline-1 outline-primary">
      <div className="flex flex-col space-y-2">
        <div className="flex flex-row justify-between">
          <Text className="font-bold text-2xl max-w-[90%] inline-block truncate">{member.firstName} {member.familyName}</Text>
          <Button disabled={disabled} style="accent" className="w-8" onClick={onClose}>X</Button>
        </div>
        <hr className="mb-1 text-zinc-500" />
      </div>
      <div className="flex flex-col w-full">
        <ContextMenuButton action="Edit" onClose={onClose} onRemove={onRemove} setDisabled={setDisabled} member={member} />
        <ContextMenuButton action="View Mischiefs" onClose={onClose} onRemove={onRemove} setDisabled={setDisabled} member={member} />
        <ContextMenuButton action="Delete" onClose={onClose} onRemove={onRemove} setDisabled={setDisabled} member={member} />
      </div>
    </div>
  );
}

function ContextMenuButton({ onClose, action, member, onRemove, setDisabled }: ContextMenuButtonProps) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function getColor(): string {
    if (action == "Delete") {
      return "text-red-500";
    }
    
    return "dark:text-white text-dark";
  }

  function getIcon(): React.JSX.Element {
    switch (action) {
      case "Edit":
        return (<EditIcon className={getColor()} />);
      case "Delete":
        return (<DeleteIcon className={getColor()} />);
      case "View Mischiefs":
        return (<EyeIcon className={getColor()} />);
      default:
        throw new Error("[DEV]: unknown action.");        
    }
  }
  
  async function contextClick() {
    if (action == "Edit") {
      onClose();
      document.location.href = `/dashboard/${member.id}/settings`;
      return;
    }

    if (action == "View Mischiefs") {
      onClose();
      document.location.href = `/dashboard/${member.id}/mischiefs`;
      return;
    }

    setLoading(true);
    setDisabled(true);

    const resp = await API.members.delete(member.id);
    if (resp.status == "error") {
      setLoading(false);
      setDisabled(false);
      setError(`${resp.error}: ${resp.message}`);
      return;
    }

    onRemove(member.id);
    setLoading(false);
    setDisabled(false);
    onClose();
  }

  return (
    <div className="flex flex-col space-y-2">
      <Button onClick={contextClick} className="w-full flex flex-row bg-background rounded-md p-2 outline-1 outline-primary items-center space-x-1">
        {getIcon()}
        <p className={getColor()}>{action}</p>
      </Button>
      <div className="flex flex-col items-center">
        <Text>{loading ? "Loading..." : ""}</Text>
        <span className="text-red-500">{error == "" ? "" : `ⓘ ${error}` }</span>
      </div>
    </div>
  );
}

export default ContextMenu;