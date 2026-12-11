import Card from "@components/Card";
import { twMerge } from "tailwind-merge";

type ContextMenuProps = {
  className?: string;
}

function ContextMenu({ className }: ContextMenuProps) {
  return (
    <Card className={twMerge("flex flex-col space-y-2 absolute min-h-8 h-auto w-30 md:w-50 p-2", className)}>
    </Card>
  );
}

export default ContextMenu;