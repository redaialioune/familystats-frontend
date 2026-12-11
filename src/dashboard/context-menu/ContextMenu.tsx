import Button from "@components/Button";
import Card from "@components/Card";
import Text from "@components/Text";
import DeleteIcon from "@dashboard/icons/DeleteIcon";
import { twMerge } from "tailwind-merge";

type ContextMenuProps = {
  className?: string;
}

function ContextMenu({ className }: ContextMenuProps) {
  return (
    <Card className={twMerge("flex flex-col space-y-2 absolute min-h-8 h-auto w-30 md:w-50 p-2", className)}>
      <Button style="accent" className="flex flex-row items-center space-x-1 h-8 w-full text-start">
        <DeleteIcon></DeleteIcon>
        <Text>Delete</Text>
      </Button>
    </Card>
  );
}

export default ContextMenu;