import type { Member } from "@core/member";
import { API } from "@api";
import { toNumber } from "@utils/general";
import { useEffect, useState, type ComponentPropsWithoutRef } from "react";
import { useParams } from "react-router-dom";
import Text from "@components/Text";
import NotFound from "@routes/NotFound";
import Card from "@components/Card";
import Input from "@components/Input";
import Subtext from "@components/Subtext";
import Button from "@components/Button";

// html uses yyyy-mm-dd
function getDate(data: Date): string {
  return data.toLocaleDateString("en-CA");
}

function MemberSettings() {
  const { id } = useParams();
  const [member, setMember] = useState<Member>();
  const [notFound, setNotFound] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  async function loadMember() {
    if (id === undefined) {
      setNotFound(true);
      return;
    }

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
    setLoading(false);
  }

  useEffect(() => {
    void (async() => { await loadMember(); })();
  }, []); // eslint-disable-line

  if (notFound) {
    return (<NotFound />);
  }

  if (loading || member === undefined) {
    return (
      <div className="flex pt-10 h-[62vh] justify-center items-center">
        <Text className="font-black text-6xl md:text-8xl">Loading...</Text>
      </div>
    );
  }

  return (
    <div className="flex flex-col pt-3 pl-3">
      <Card className="flex flex-col w-[98%] md:w-[99%] h-auto p-2 pb-3 space-y-2">
        <Text className="font-bold text-lg">{member.firstName} {member.familyName}</Text>
        <hr className="text-zinc-500" />
        <div className="flex flex-col space-y-2">
          <InputSubtext defaultValue={member.firstName} content="First Name" />
          <InputSubtext defaultValue={member.familyName} content="Family Name" />
          <InputSubtext defaultValue={getDate(member.born)} type="date" content="Born on" />
        </div>
        <Button style="accent" className="w-28 h-8 mt-1">Save Changes</Button>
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

export default MemberSettings;