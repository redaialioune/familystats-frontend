import type { Member } from "@core/member";
import type { RemoveMemberFn } from "@dashboard/types";
import Card from "@components/Card";
import Text from "@components/Text";
import Subtext from "@components/Subtext";
import Button from "@components/Button";
import EllipsisButton from "./EllipsisButton";
import { roundNum } from "@utils/general";

// DD/MM/YY
function prettifyDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
}

function getAge(born: Date): number {
  return new Date().getFullYear() - born.getFullYear();
}

function getBehaviour(note: number): string {
  if (note <= -20) {
    return "Very Poor";
  }
  if (note < 0) {
    return "Poor";
  }
  if (note < 5) {
    return "Very Bad";
  }
  if (note < 10) {
    return "Bad";
  }
  if (note < 14) {
    return "Good";
  }
  if (note < 17) {
    return "Better";
  }

  return "Excellent";
}

type MemberCardProps = {
  member: Member,
  onRemove: RemoveMemberFn,
  addMischief: (member: Member) => void 
}

function MemberCard({ member, onRemove, addMischief }: MemberCardProps) {
  return (
    <Card key={member.id} className="flex flex-col pt-2 pl-3 pr-3 w-52 md:w-80">
      <div className="flex flex-row justify-between">
        <Text className="text-xl font-bold text-black dark:text-white self-center md:self-start max-w-full inline-block truncate">{member.firstName} {member.familyName}</Text>
        <EllipsisButton member={member} onRemove={onRemove} />
      </div>
      <Subtext>Age: {getAge(member.born)}</Subtext>
      <Subtext>Born: {prettifyDate(member.born)}</Subtext>
      <Subtext>Behaviour: {getBehaviour(member.behaviour)}</Subtext>
      <Text className="pt-2">Behaviour Note: {roundNum(member.behaviour)}/20</Text>
      <Button style="accent" className="mt-1 p-1 self-center w-[98%] rounded-lg" onClick={() => addMischief(member)}>+ Add Mischief</Button>
    </Card>
  );
}

export default MemberCard;