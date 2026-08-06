import type { Member } from "@core/member";
import { useEffect, useState } from "react";
import { ModalBuilder } from "@modals/ModalBuilder";
import { API } from "@api";
import Text from "@components/Text";
import MemberCard from "@components/MemberCard";
import PlusCard from "@components/PlusCard";
import PromptModal from "@modals/PromptModal";

function Dashboard() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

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

  function onRemoveMember(id: number) {
    const member = members.findIndex(x => x.id == id);
    if (member <= -1) return;
    setMembers(mem => mem.toSpliced(member, 1));
  }

  async function addMischief() {
    // TODO: rename cost to deduction
    const options = new ModalBuilder("Add Mischief")
      .addTextInput("comment", "The comment of the mischief done", "Comment...")
      .addSlider("deduction", "The amount subtracted from the note", "Deduction", 1, 10);
    
    const data = await PromptModal.show(options.get());
    if (data == undefined) {
      return;
    }

    console.log(data);
  }

  // TODO: should be a general utility function (also used for sign up and sign in)
  async function validateUser() {
    const user = await API.user.get();
    if (user.status == "error") {
      window.location.href = "/signin";
      return;
    }

    setLoading(false);
  }

  useEffect(() => {
    void (async() => { await validateUser(); })();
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
        <MemberCard member={member} onRemove={onRemoveMember} addMischief={addMischief} />
      ))}
      <PlusCard onClick={addMember} />
    </div>
  );
}

export default Dashboard;