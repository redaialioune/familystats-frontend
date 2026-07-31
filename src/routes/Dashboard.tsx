import type React from "react";
import Card from "../components/Card";
import Text from "../components/Text";
import Button from "../components/Button";
import { useEffect, useState } from "react";
import axios, { type AxiosResponse } from "axios";
import { USER_URL } from "../constants";
import type { User } from "../types";

interface CardData {
  name: string;
  age: number;
  born: Date;
  behaviour: string;
  note: number;
}

// DD/MM/YY
function prettifyDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
}

function defaultUser(): User {
  return {
    id: -1,
    username: "guest",
    email: "guest@guest.guest",
    createdAt: new Date(),
    photo: null
  };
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
      {cards.map(card => (
        <Card className="flex flex-col pt-2 pl-3 pr-3">
          <Text className="text-xl font-bold  text-black dark:text-white self-center md:self-start max-w-full inline-block truncate">{card.name}</Text>
          <Subtext>Age: {card.age}</Subtext>
          <Subtext>Born: {prettifyDate(card.born)}</Subtext>
          <Subtext>Behaviour: {card.behaviour}</Subtext>
          <Text className="pt-2">Note: {card.note}/20</Text>
          <Button className="mt-1 p-1 self-center bg-amber-300 w-[98%] rounded-lg">+ Add Mischief</Button>
        </Card>
      ))}
      <PlusCard onClick={onPlusClick} />
    </div>
  );
}

function PlusCard({ onClick }: { onClick: React.MouseEventHandler<HTMLButtonElement> }) {
  return (
    <Card className="flex justify-center items-center text-black dark:text-white">
      <button onClick={onClick} className="font-bold text-3xl outline-1 outline-black/20 dark:outline-white/20 rounded-full p-3 pb-4 pl-5 pr-5 hover:cursor-pointer">+</button>
    </Card>
  );
}

const Subtext: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <span className="text-sm text-zinc-700 dark:text-zinc-500">{children}</span>
  );
};

export default Dashboard;