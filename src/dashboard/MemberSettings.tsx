import type { Member } from "@core/member";
import { API } from "@api";
import { toNumber } from "@utils/general";
import { useEffect, useState, type ChangeEvent, type ComponentPropsWithoutRef } from "react";
import { useParams } from "react-router-dom";
import Text from "@components/Text";
import NotFound from "@routes/NotFound";
import Card from "@components/Card";
import Input from "@components/Input";
import Subtext from "@components/Subtext";
import Button from "@components/Button";
import Skeleton from "@components/Skeleton";

// html uses yyyy-mm-dd
function getDate(data: Date): string {
  return data.toLocaleDateString("en-CA");
}

function defaultMember(): Member {
  return {
    firstName: "unknown",
    familyName: "null",
    born: new Date(),
    createdAt: new Date(),
    behaviour: 20,
    userId: -1,
    id: -1
  };
}

function MemberSettings() {
  const { id } = useParams();
  const [member, setMember] = useState<Member>(defaultMember());
  const [newMember, setNewMember] = useState<Member>(defaultMember());
  const [notFound, setNotFound] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [status, setStatus] = useState<string>("");
  const [disable, setDisable] = useState<boolean>(true);

  function changeDisableState(newMem: Member) {
    for (const prop of Object.keys(member) as (keyof Member)[]) {
      const newPropValue = newMem[prop];
      const propValue = member[prop];

      if (prop == "born") continue;
      if (typeof newPropValue == "string" && newPropValue.trim() == "") continue;
      if (newPropValue == propValue) continue;
      setDisable(false);
      return;
    }

    if (getDate(newMem["born"]) != getDate(member["born"])) {
      setDisable(false);
      return;
    }

    setDisable(true);
  }

  function onInfoChange<T extends keyof Member>(key: T, e: ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    if (key == "born") {
      changeNewMember("born", new Date(e.target.value));
      return;
    }

    changeNewMember(key, e.target.value as Member[T]);
  }

  async function saveChanges() {
    setDisable(true);
    setStatus("Loading...");
    const resp = await API.members.patch(member.id, newMember);
    if (resp.status == "error") {
      setStatus(`${resp.error}: ${resp.message}`);
      return;
    }

    setStatus("Changes were applied successfully.");
  }

  function changeNewMember<T extends keyof Member>(prop: T, data: Member[T]) {
    const newMem = { ...newMember, [prop]: data };
    setNewMember(newMem);
    changeDisableState(newMem);
  }

  async function loadMember() {
    const memberId = toNumber(id);
    if (memberId === undefined) {
      setNotFound(true);
      return;
    }

    const resp = await API.members.get(memberId);
    if (resp.status == "error") {
      setNotFound(true);
      return;
    }

    setMember(resp.data);
    setNewMember(resp.data);
    setLoading(false);
  }

  useEffect(() => {
    void (async() => { await loadMember(); })();
  }, []); // eslint-disable-line

  if (notFound) {
    return (<NotFound />);
  }

  if (loading) {
    return (<LoadingPage />);
  }

  return (
    <div className="flex flex-col pt-3 pl-3">
      <Card className="flex flex-col w-[98%] md:w-[99%] h-auto p-2 pb-3 space-y-2">
        <Text className="font-bold text-lg">{member.firstName} {member.familyName}</Text>
        <hr className="text-zinc-500" />
        <div className="flex flex-col space-y-2">
          <InputSubtext defaultValue={member.firstName} content="First Name" onChange={(e) => onInfoChange("firstName", e)} />
          <InputSubtext defaultValue={member.familyName} content="Family Name" onChange={(e) => onInfoChange("familyName", e)} />
          <InputSubtext defaultValue={getDate(member.born)} content="Born on" onChange={(e) => onInfoChange("born", e)} type="date" />
        </div>
        <div className="flex flex-row items-center space-x-3">
          <Button style="accent" className="w-28 h-8 mt-1" onClick={saveChanges} disabled={disable}>Save Changes</Button>
          <Text>{status}</Text>
        </div>
      </Card>
    </div>
  );
}

function InputSubtext({ ...props }: ComponentPropsWithoutRef<"input"> & { content: string }) {
  return (
    <div className="flex flex-col space-y-1">
      <Subtext>{props.content}</Subtext>
      <Input {...props} />
    </div>
  );
}

// LOADING PAGE //
function LoadingPage() {
  return (
    <div className="flex flex-col pt-3 pl-3">
      <Skeleton className="flex flex-col w-[98%] md:w-[99%] h-auto p-2 pb-3 space-y-2">
        <Skeleton className="h-7 w-full bg-primary-ring" />
        <div className="h-1" />
        <Skeleton className="h-5 w-20 bg-primary-ring" />
        <Skeleton className="h-10 w-full bg-primary-ring" />
        <Skeleton className="h-5 w-25 bg-primary-ring" />
        <Skeleton className="h-10 w-full bg-primary-ring" />
        <Skeleton className="h-5 w-19 bg-primary-ring" />
        <Skeleton className="h-10 w-full bg-primary-ring" />
        <div className="h-0.5" />
        <Skeleton className="h-8 w-25 bg-primary-ring" />
      </Skeleton>
    </div>
  );
}

export default MemberSettings;