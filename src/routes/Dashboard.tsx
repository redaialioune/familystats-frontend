import type React from "react";
import Card from "../components/Card";
import Text from "../components/Text";
import Button from "../components/Button";
import { useState } from "react";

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

function Dashboard() {
  const [cards, setCards] = useState<CardData[]>([]);
  function pushCard(data: CardData) {
    setCards([...cards, data]);
  }

  function onPlusClick() {
    pushCard({ name: "Name", age: 23, born: new Date(), behaviour: "Excellent", note: 19.85 });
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