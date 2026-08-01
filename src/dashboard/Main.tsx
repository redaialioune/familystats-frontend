import Text from "@components/Text";
import MemberCard from "@components/MemberCard";
import PlusCard from "@components/PlusCard";
import { useEffect, useState } from "react";
import axios, { type AxiosResponse } from "axios";
import { USER_URL } from "@constants";
import type { User } from "@types";
import type { CardData } from "@dashboard/types";
import { ModalBuilder } from "@modals/ModalBuilder";
import InputModal from "@modals/InputModal";

function defaultUser(): User {
  return { id: -1, username: "", email: "", createdAt: new Date(), photo: null };
}

function Dashboard() {
  const [cards, setCards] = useState<CardData[]>([]);
  // eslint-disable-next-line
  const [_, setUser] = useState<User>(defaultUser());
  const [loading, setLoading] = useState(true);
  
  const pushCard = (data: CardData) => setCards([...cards, data]);
  async function onPlusClick() {
    const options = new ModalBuilder("Add Member")
      .addInput("fname", "First Name", "The first name of the family member")
      .addInput("lname", "Last Name", "The last name of the family member")
      .addInput("born", "Born", "The date when the family member was born", "date")
      .get();

    const data = await InputModal.show(options);
    if (data == undefined) {
      return;
    }

    console.log(data);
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
    </div>
  );
}

export default Dashboard;