import type { Mischief } from "@core/mischief";
import Card from "@components/Card";
import Text from "@components/Text";
import Button from "@components/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit, faTrashCan } from "@fortawesome/free-regular-svg-icons";

type MischiefCardProps = {
  mischief: Mischief,
  deleteMischief: (mischief: Mischief) => void,
  editMischief: (mischief: Mischief) => void
}

function MischiefCard({ mischief, deleteMischief, editMischief }: MischiefCardProps) {
  return (
    <Card key={mischief.id} className="flex flex-col w-[98%] md:w-[99%] h-auto p-2">
      <div>
        <div className="flex flex-row space-x-1">
          <Text className="font-semibold">Deduction: </Text>
          <Text>{mischief.deduction}</Text>
        </div>
        <div className="flex flex-col space-y-1">
          <Text className="font-semibold">Comment</Text>
          <Text className="wrap-break-word whitespace-pre-wrap">{mischief.comment}</Text>
        </div>
      </div>
      <div className="mt-3 flex flex-row space-x-2">
        <Button style="accent" className="h-full w-auto flex flex-row p-1 pr-2 items-center" onClick={() => editMischief(mischief)}>
          <FontAwesomeIcon icon={faEdit} />
          <Text>Edit</Text>
        </Button>
        <Button style="accent" className="h-full w-auto flex flex-row p-1 pr-2 items-center" onClick={() => deleteMischief(mischief)}>
          <FontAwesomeIcon icon={faTrashCan} />
          <Text>Delete</Text>
        </Button>
      </div>
    </Card>
  );
}

export default MischiefCard;