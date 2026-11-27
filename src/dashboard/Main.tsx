import type { Member } from "@core/member";
import { useEffect, useState } from "react";
import { ModalBuilder } from "@modals/ModalBuilder";
import { API } from "@api";
import { toNumber } from "@utils/general";
import { validateUser } from "@utils/api";
import MemberCard from "@components/MemberCard";
import PlusCard from "@components/PlusCard";
import PromptModal from "@modals/PromptModal";
import Skeleton from "@components/Skeleton";

function Dashboard() {
  const [loading, setLoading] = useState(true);

  // Member //
  const [members, setMembers] = useState<Member[]>([]);
  async function addMember() {
    const options = new ModalBuilder("Add Member")
      .addTextInput("first", "The first name of the family member", "First Name", /^[A-Z][a-zA-Z]+$/)
      .addTextInput("last", "The last name of the family member", "Last Name", /^[A-Z][a-zA-Z]+$/)
      .addDateInput("born", "The date when the family member was born");

    options.addErrorMessage("first", "First name should start with an uppercase letter and should only have alphabetical letters and no spaces.");
    options.addErrorMessage("last", "Last name should start with an uppercase letter and should only have alphabetical letters and no spaces.");

    const data = await PromptModal.show(options.get());
    if (data == undefined) {
      return;
    }

    const born = new Date(data.inputs.born);
    const resp = await API.members.create({ 
      firstName: data.inputs.first,
      familyName: data.inputs.last,
      born: born
    });

    setMembers([...members, resp]);
  }

  async function loadMembers() {
    const members = await API.members.getAll();
    setMembers(members);
  }

  async function updateMember<T extends keyof Member>(memberId: number, prop: T, data: Member[T]) {
    setMembers(prev => prev.map(x => {
      if (x.id == memberId)
        return { ...x, [prop]: data };

      return x;
    }));
  }

  function removeMember(memberId: number) {
    const arrayId = members.findIndex(x => x.id == memberId);
    if (arrayId <= -1) return;
    setMembers(mem => mem.toSpliced(arrayId, 1));
  }

  // Mischief //
  async function addMischief(member: Member) {
    const options = new ModalBuilder("Add Mischief")
      .addTextInput("comment", "The comment of the mischief done", "Comment...")
      .addNumberInput("deduction", "The amount subtracted from the note", "Deduction");
    
    const data = await PromptModal.show(options.get());
    if (data == undefined) {
      return;
    }

    const deductionNum = toNumber(data.inputs.deduction);
    if (deductionNum === undefined) {
      return;
    }

    const deduction = Math.max(0, deductionNum);
    await API.members.patch(member.id, { deduction });
    await API.mischief.create(member.id, {
      comment: data.inputs.comment,
      deduction: deduction
    });

    updateMember(member.id, "behaviour", member.behaviour - deduction);
  }

  useEffect(() => {
    void (async() => { await validateUser("error", "/signin", setLoading); })();
    void (async() => { await loadMembers(); })();
  }, []);

  if (loading) {
    return (<LoadingPage />);
  }

  return (
    <div className="flex flex-wrap gap-4 pt-4 justify-center">
      {members.map((member) => (
        <MemberCard
          key={member.id}
          member={member}
          onRemove={removeMember}
          addMischief={addMischief} 
        />
      ))}
      <PlusCard onClick={addMember} />
    </div>
  );
}

// LOADING PAGE //
function SkeletonCard() {
  return (
    <Skeleton className="flex w-52 md:w-80 h-43 p-2 flex-col space-y-3">
      <Skeleton className="w-full h-8 bg-primary-ring" />
      <Skeleton className="w-20 h-4 bg-primary-ring" />
      <Skeleton className="w-25 h-4 bg-primary-ring" />
      <Skeleton className="w-23 h-4 bg-primary-ring" />
      <Skeleton className="w-full h-8 bg-primary-ring" />
    </Skeleton>
  );
}

function LoadingPage() {
  const cards = [];
  for (let i = 0; i < 3; i++) {
    cards.push(<SkeletonCard />);
  }

  return (
    <div className="flex flex-wrap gap-4 pt-4 justify-center">
      {cards}
    </div>
  );
}

export default Dashboard;