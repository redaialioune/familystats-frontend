import type { Mischief } from "@core/mischief";
import Card from "@components/Card";
import Text from "@components/Text";
import Button from "@components/Button";
import EditIcon from "@dashboard/icons/EditIcon";
import DeleteIcon from "@dashboard/icons/DeleteIcon";
import PromptModal from "@modals/PromptModal";
import { ModalBuilder } from "@modals/ModalBuilder";

type MischiefCardProps = {
  mischief: Mischief,
  deleteMischief: (data: Mischief) => void
}

function MischiefCard({ mischief, deleteMischief }: MischiefCardProps) {
  async function editMischief() {
    const modal = new ModalBuilder("Edit Mischief")
      .addTextInput("comment", "Comment", "Comment", undefined, mischief.comment)
      .addNumberInput("deduction", "Deduction", "Deduction", mischief.deduction);
    
    const data = await PromptModal.show(modal.get());
    if (data === undefined) {
      return;
    }

    console.log(data);
  }

  return (
    <Card key={mischief.id} className="flex flex-col w-[98%] md:w-[99%] h-auto p-2">
      <Text className="font-black text-xl">ID: {mischief.id}</Text>
      <div>
        <div className="flex flex-row space-x-1">
          <Text className="font-semibold">Comment: </Text>
          <Text>{mischief.comment}</Text>
        </div>
        <div className="flex flex-row space-x-1">
          <Text className="font-semibold">Deduction: </Text>
          <Text>{mischief.deduction}</Text>
        </div>
      </div>
      <div className="mt-3 flex flex-row space-x-2">
        <Button style="accent" className="h-full w-auto flex flex-row p-1 pr-2 items-center" onClick={editMischief}>
          <EditIcon />
          <Text>Edit</Text>
        </Button>
        <Button style="accent" className="h-full w-auto flex flex-row p-1 pr-2 items-center" onClick={() => deleteMischief(mischief)}>
          <DeleteIcon />
          <Text>Delete</Text>
        </Button>
      </div>
    </Card>
  );
}

export default MischiefCard;