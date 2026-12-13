import type { Mischief } from "@core/mischief";
import { API } from "@api";
import { toNumber } from "@utils/general";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ModalBuilder } from "@modals/ModalBuilder";
import Text from "@components/Text";
import NotFound from "@routes/NotFound";
import MischiefCard from "@components/MischiefCard";
import PromptModal from "@modals/PromptModal";
import Skeleton from "@components/Skeleton";

function MischiefPage() {
  const { id } = useParams();
  const [mischiefs, setMischiefs] = useState<Mischief[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [notFound, setNotFound] = useState<boolean>(false);

  async function updateMischief<T extends keyof Mischief>(mischiefId: number, prop: T, data: Mischief[T]) {
    setMischiefs(prev => prev.map(x => {
      if (x.id == mischiefId)
        return { ...x, [prop]: data };

      return x;
    }));
  }

  async function deleteMischief(mischief: Mischief) {
    const arrayId = mischiefs.findIndex(x => x.id == mischief.id);
    if (arrayId <= -1) return;
    setMischiefs(m => m.toSpliced(arrayId, 1));
    
    await API.mischief.delete(mischief.memberId, mischief.id);
    await API.members.patch(mischief.memberId, {
      deduction: -mischief.deduction
    });
  }

  async function editMischief(mischief: Mischief) {
    const modal = new ModalBuilder("Edit Mischief")
      .addTextArea("comment", "Comment", "Comment", mischief.comment)
      .addNumberInput("deduction", "Deduction", "Deduction");
    
    const data = await PromptModal.show(modal.get());
    if (data === undefined) {
      return;
    }

    const deductionNum = toNumber(data.get("deduction"));
    if (deductionNum === undefined) {
      return;
    }
    
    const deduction = Math.max(0, deductionNum);
    await API.mischief.patch(mischief.memberId, mischief.id, {
      comment: data.get("comment"),
      deduction: deduction
    });
    await API.members.patch(mischief.memberId, {
      deduction: (-mischief.deduction) + deduction
    });

    updateMischief(mischief.id, "deduction", deduction);
    updateMischief(mischief.id, "comment", data.get("comment"));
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
  }, []); // eslint-disable-line

  if (notFound) {
    return (<NotFound />);
  }

  if (loading) {
    return (<SkeletonPage />);
  }

  if (mischiefs.length <= 0) {
    return (
      <div className="flex flex-col h-[calc(100dvh-14rem)] items-center justify-center space-y-8">
        <Text className="text-7xl font-bold scale-150">Empty</Text>
        <Text className="text-lg font-bold opacity-60 scale-125">Nothing to see here.</Text>
      </div>
    );
  }

  return (
    <div className="flex flex-col space-y-3 pt-3 pl-3 w-full">
      {mischiefs.map(mischief => (
        <MischiefCard 
          key={mischief.id}
          mischief={mischief}
          deleteMischief={deleteMischief}
          editMischief={editMischief}
        />
      ))}
    </div>
  );
}

// SKELETON PAGE //
function SkeletonCard() {
  return (
    <Skeleton className="flex flex-col space-y-2 p-2">
      <Skeleton className="h-7 w-full bg-primary-ring" />
      <Skeleton className="h-5 w-23 bg-primary-ring" />
      <Skeleton className="h-5 w-20 bg-primary-ring" />
      <div className="flex flex-row space-x-2">
        <Skeleton className="h-8 w-20 bg-primary-ring" />
        <Skeleton className="h-8 w-20 bg-primary-ring" />
      </div>
    </Skeleton>
  );
}

function SkeletonPage() {
  const cards = [];
  for (let i = 0; i < 2; i++) {
    cards.push(<SkeletonCard />);
  }

  return (
    <div className="flex flex-col space-y-3 p-3 w-full">
      {cards}
    </div>
  );
}

export default MischiefPage;