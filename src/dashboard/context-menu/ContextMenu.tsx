import Card from "@components/Card";
import { twMerge } from "tailwind-merge";

type ContextMenuProps = {
  className?: string;
  children: React.ReactNode;
}

function ContextMenu({ className, children }: ContextMenuProps) {
  return (
    <Card className={twMerge("flex flex-col space-y-2 absolute min-h-8 h-auto w-50 md:w-60 p-2", className)}>
      {children}
    </Card>
  );
}

export default ContextMenu;