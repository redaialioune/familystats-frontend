import type { Member } from "@core/member";
import { useEffect, useState } from "react";
import { ModalBuilder } from "@modals/ModalBuilder";
import { API } from "@api";
import Text from "@components/Text";
import MemberCard from "@components/MemberCard";
import PlusCard from "@components/PlusCard";
import PromptModal from "@modals/PromptModal";
import { validateUser } from "@utils/api";
import { clamp, toNumber } from "@utils/general";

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
      .addNumberInput("deduction", "The amount subtracted from the note");
    
    const data = await PromptModal.show(options.get());
    if (data == undefined) {
      return;
    }

    const deductionNum = toNumber(data.inputs.deduction);
    if (deductionNum === undefined) {
      return;
    }

    const deduction = clamp(deductionNum, 0, 20);
    const behaviour = Math.min(member.behaviour - deduction, 20);
    await API.members.patch(member.id, { behaviour_note: behaviour });
    await API.mischief.create(member.id, {
      comment: data.inputs.comment,
      deduction: deduction
    });

    updateMember(member.id, "behaviour", behaviour);
  }

  useEffect(() => {
    void (async() => { await validateUser("error", "/signin", setLoading); })();
    void (async() => { await loadMembers(); })();
  }, []);

  if (loading) {
    return (
      <div className="flex pt-10 h-[62vh] justify-center items-center">
        <Text className="font-black text-6xl md:text-8xl">Loading...</Text>
      </div>
    );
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

export default Dashboard;