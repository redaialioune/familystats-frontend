import type { Mischief } from "@core/mischief";
import { API } from "@api";
import { toNumber } from "@utils/general";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Text from "@components/Text";
import NotFound from "@routes/NotFound";
import MischiefCard from "@components/MischiefCard";

function MischiefPage() {
  const { id } = useParams();
  const [mischiefs, setMischiefs] = useState<Mischief[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [notFound, setNotFound] = useState<boolean>(false);

  async function deleteMischief(data: Mischief) {
    const arrayId = mischiefs.findIndex(x => x.id == data.id);
    if (arrayId <= -1) return;
    setMischiefs(mischief => mischief.toSpliced(arrayId, 1));
    
    await API.mischief.delete(data.memberId, data.id);
    await API.members.patch(data.memberId, {
      deduction: -data.deduction
    });
  }

  async function loadMischiefs() {
    if (id === undefined) {
      setNotFound(true);
      return;
    }

    const memberId = toNumber(id);
    if (memberId === undefined) {
      setNotFound(true);
      return;
    }

    const resp = await API.mischief.getAll(memberId);
    if (resp.status == "error") {
      setNotFound(true);
      return;
    }

    setMischiefs(resp.data);
    setLoading(false);
  }

  useEffect(() => {
    void (async() => { await loadMischiefs(); })();
  }, []);

  if (notFound) {
    return (<NotFound />);
  }

  // TODO: show a skeleton instead when loading
  if (loading) {
    return (
      <div className="flex pt-10 h-[62vh] justify-center items-center">
        <Text className="font-black text-6xl md:text-8xl">Loading...</Text>
      </div>
    );
  }

  return (
    <div className="flex flex-col space-y-3 pt-3 pl-3 w-full">
      {mischiefs.map(mischief => (
        <MischiefCard key={mischief.id} mischief={mischief} deleteMischief={deleteMischief} />
      ))}
    </div>
  )
}

export default MischiefPage;