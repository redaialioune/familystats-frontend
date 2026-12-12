import Card from "@components/Card";
import { twMerge } from "tailwind-merge";

type ContextMenuProps = {
  className?: string;
  children: React.ReactNode;
  ref: React.Ref<HTMLDivElement>
}

function ContextMenu({ className, children, ref }: ContextMenuProps) {
  function onBlur(e: React.FocusEvent<HTMLDivElement, Element>) {
    if (e.currentTarget.contains(e.relatedTarget)) return;
    e.currentTarget.hidden = true;
  }

  return (
    <Card tabIndex={0} onBlur={onBlur} ref={ref} hidden={true} className={twMerge("flex flex-col space-y-2 absolute min-h-8 h-auto w-50 md:w-60 p-2", className)}>
      {children}
    </Card>
  );
}

export default ContextMenu;