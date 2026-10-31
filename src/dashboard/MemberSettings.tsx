import type { Member } from "@core/member";
import { API } from "@api";
import { toNumber } from "@utils/general";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Text from "@components/Text";
import NotFound from "@routes/NotFound";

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
    <Text>Member FamilyName: {member.familyName}</Text>
  );
}

export default MemberSettings;