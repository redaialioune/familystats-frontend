import Button from "@components/Button";
import Text from "@components/Text";
import { twMerge } from "tailwind-merge";
import { type IconDefinition } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export type ContextMenuButtonProps = {
  style?: "default" | "red";
  className?: string;
  onClick?: () => void;
  icon: IconDefinition;
  text: string;
  href?: string;
}

function ContextMenuButton({ className, onClick, icon, text, style, href }: ContextMenuButtonProps) {
  const styleClass = style == "red" ? "dark:text-red-500 text-red-500" : "";
  return (
    <Button href={href} onClick={onClick} className={twMerge("flex flex-row items-center space-x-1 h-8 w-full text-start outline-1 outline-primary rounded-md bg-background pl-1", className)}>
      <FontAwesomeIcon className={styleClass} icon={icon} />
      <Text className={styleClass}>{text}</Text>
    </Button>
  );
}

export default ContextMenuButton;