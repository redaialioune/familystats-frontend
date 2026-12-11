import Button from "@components/Button";
import Text from "@components/Text";
import { twMerge } from "tailwind-merge";

type ContextMenuButtonProps = {
  className?: string;
  onClick: () => void;
  children: React.ReactNode;
  text: string;
}

function ContextMenuButton({ className, onClick, children, text }: ContextMenuButtonProps) {
  return (
    <Button onClick={onClick} style="accent" className={twMerge("flex flex-row items-center space-x-1 h-8 w-full text-start", className)}>
      {children}
      <Text>{text}</Text>
    </Button>
  );
}

export default ContextMenuButton;