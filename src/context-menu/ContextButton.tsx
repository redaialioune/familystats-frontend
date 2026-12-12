import Button, { type ButtonProps } from "@components/Button";
import { showContextMenu } from "./logic";

type ContextButtonProps = ButtonProps & { ctxMenu: React.RefObject<HTMLDivElement | null> };
function ContextButton({ children, ctxMenu, ...props }: ContextButtonProps) {
  return (
    <Button {...props} onMouseDown={(e) => e.preventDefault()} onClick={() => showContextMenu(ctxMenu)}>
      {children}
    </Button>
  );
}

export default ContextButton;