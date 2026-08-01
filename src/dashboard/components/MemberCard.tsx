import type { CardData } from "@dashboard/types";
import Card from "@components/Card";
import Text from "@components/Text";
import Subtext from "@components/Subtext";
import EditButton from "@components/EditButton";
import Button from "@components/Button";

// DD/MM/YY
function prettifyDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
}

function MemberCard({ info, id }: { info: CardData, id: number }) {
  return (
    <Card key={id} className="flex flex-col pt-2 pl-3 pr-3">
      <div className="flex flex-row justify-between">
        <Text className="text-xl font-bold text-black dark:text-white self-center md:self-start max-w-full inline-block truncate">{info.name}</Text>
        <EditButton className="w-5 h-5" />
      </div>
      <Subtext>Age: {info.age}</Subtext>
      <Subtext>Born: {prettifyDate(info.born)}</Subtext>
      <Subtext>Behaviour: {info.behaviour}</Subtext>
      <Text className="pt-2">Behaviour Note: {info.note}/20</Text>
      <Button style="accent" className="mt-1 p-1 self-center w-[98%] rounded-lg">+ Add Mischief</Button>
    </Card>
  );
}

export default MemberCard;