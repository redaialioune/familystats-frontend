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

// TODO: move dashboard components to src/dashboard/components
// and Dashboard.tsx to src/dashboard/Main.tsx
function EditButton({ href, className }: {href?: string, className?: string}) {
  return (
    <Button href={href}>
     <svg className={`text-black dark:text-white ${className}`} fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
        <path d="M535.6 85.7c-21.9-21.9-57.3-21.9-79.2 0L432 110.1l97.9 97.9 24.4-24.4c21.9-21.9 21.9-57.3 0-79.2zm-299.2 220c-6.1 6.1-10.8 13.6-13.5 21.9l-29.6 88.8c-2.9 8.6-.6 18.1 5.8 24.6s15.9 8.7 24.6 5.8l88.8-29.6c8.2-2.7 15.7-7.4 21.9-13.5L496 241.9 398.1 144zM160 128c-53 0-96 43-96 96v256c0 53 43 96 96 96h256c53 0 96-43 96-96v-96c0-17.7-14.3-32-32-32s-32 14.3-32 32v96c0 17.7-14.3 32-32 32H160c-17.7 0-32-14.3-32-32V224c0-17.7 14.3-32 32-32h96c17.7 0 32-14.3 32-32s-14.3-32-32-32z" />
      </svg>
    </Button>
  );
};

function MemberCard({ info, id }: { info: CardData, id: number }) {
  return (
    <Card key={id} className="flex flex-col pt-2 pl-3 pr-3">
      <div className="flex flex-row justify-between">
        <Text className="text-xl font-bold text-black dark:text-white self-center md:self-start max-w-full inline-block truncate">{info.name}</Text>
        <EditButton className="w-5 h-5" />
      </div>
      <Subtext>Age: {info.age}</Subtext>
      <Subtext>Born: {prettifyDate(info.born)}</Subtext>
      <Subtext>Behaviour: {info.behaviour}</Subtext>
      <Text className="pt-2">Behaviour Note: {info.note}/20</Text>
      <Button style="accent" className="mt-1 p-1 self-center w-[98%] rounded-lg">+ Add Mischief</Button>
    </Card>
  );
}

function PlusCard({ onClick }: { onClick: React.MouseEventHandler<HTMLButtonElement> }) {
  return (
    <Card className="flex justify-center items-center text-black dark:text-white">
      <button onClick={onClick} className="font-bold text-3xl outline-1 outline-black/20 dark:outline-white/20 rounded-full p-3 pb-4 pl-5 pr-5 hover:cursor-pointer">+</button>
    </Card>
  );
}

function Subtext({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-sm text-zinc-700 dark:text-zinc-500">{children}</span>
  );
};

export default Dashboard;