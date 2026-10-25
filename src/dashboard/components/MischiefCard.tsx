import type { Mischief } from "@core/mischief";
import Card from "@components/Card";
import Text from "@components/Text";
import Button from "@components/Button";
import EditIcon from "@dashboard/icons/EditIcon";
import DeleteIcon from "@dashboard/icons/DeleteIcon";

type MischiefCardProps = {
  mischief: Mischief,
  deleteMischief: (mischief: Mischief) => void,
  editMischief: (mischief: Mischief) => void
}

function MischiefCard({ mischief, deleteMischief, editMischief }: MischiefCardProps) {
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
        <Button style="accent" className="h-full w-auto flex flex-row p-1 pr-2 items-center" onClick={() => editMischief(mischief)}>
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