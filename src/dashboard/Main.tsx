import Text from "@components/Text";
import MemberCard from "@components/MemberCard";
import PlusCard from "@components/PlusCard";
import InputModal from "@modals/InputModal";
import { useEffect, useState } from "react";
import axios, { type AxiosResponse } from "axios";
import { USER_URL } from "@constants";
import type { User } from "@types";
import type { CardData } from "@dashboard/types";

function defaultUser(): User {
  return { id: -1, username: "", email: "", createdAt: new Date(), photo: null };
}

function Dashboard() {
  const [cards, setCards] = useState<CardData[]>([]);
  // eslint-disable-next-line
  const [_, setUser] = useState<User>(defaultUser());
  const [loading, setLoading] = useState(true);
  
  const pushCard = (data: CardData) => setCards([...cards, data]);
  function onPlusClick() {
    pushCard({ name: "Name", age: 23, born: new Date(), behaviour: "Excellent", note: 19.85 });
  }

  async function getUser() {
    const result: AxiosResponse | undefined = await axios.get(USER_URL, {
      withCredentials: true
    }).catch(() => {
      return undefined;
    });

    if (result == undefined) {
      window.location.href = "/signin";
      return;
    }

    setUser(result.data);
    // TODO: might remove soon!
    await new Promise((resolve) => setTimeout(resolve, 100));
    setLoading(false);
  }

  useEffect(() => {
    void (async() => { await getUser(); })();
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
      {cards.map((card, index) => (
        <MemberCard info={card} id={index} />
      ))}
      <PlusCard onClick={onPlusClick} />
      <InputModal />
    </div>
  );
}

export default Dashboard;