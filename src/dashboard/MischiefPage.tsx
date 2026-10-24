import { API } from "@api";
import Text from "@components/Text";
import type { Mischief } from "@core/mischief";
import { roundNum, toNumber } from "@utils/general";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function MischiefPage() {
  const { id } = useParams();
  const [mischiefs, setMischiefs] = useState<Mischief[]>();
  const [loading, setLoading] = useState<boolean>(true);

  async function loadMischiefs() {
    if (id === undefined) {
      window.location.href = "/signin";
      return;
    }

    const memberId = toNumber(id);
    if (memberId === undefined) {
      window.location.href = "/signin";
      return;
    }

    const resp = await API.mischief.getAll(memberId);
    setMischiefs(resp);
    setLoading(false);
  }

  useEffect(() => {
    void (async() => { await loadMischiefs(); })();
  });

  // TODO: show a skeleton instead when loading
  if (loading) {
    return (
      <div className="flex pt-10 h-[62vh] justify-center items-center">
        <Text className="font-black text-6xl md:text-8xl">Loading...</Text>
      </div>
    );
  }

  return (
    <div>
      <Text>Member ID: {id}</Text>
      <br></br>
      <Text>Mischiefs:</Text>
      <br></br>
      {mischiefs?.map(x => (<div>
        <Text>Mischief Id: {x.id}</Text>
        <br></br>
        <Text>Comment: {x.comment}</Text>
        <br></br>
        <Text>Deduction: {roundNum(x.deduction)}</Text>
        <br></br>
        <br></br>
      </div>))}
    </div>
  )
}

export default MischiefPage;