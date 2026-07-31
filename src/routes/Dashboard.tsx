import type React from "react";
import Card from "../components/Card";
import Text from "../components/Text";
import Button from "../components/Button";

function Dashboard() {
  return (
    <div className="flex flex-wrap gap-4 pt-4 justify-center">
      <Card className="flex flex-col pt-2 pl-3 pr-3">
        <Text className="text-xl font-bold  text-black dark:text-white self-center md:self-start max-w-full inline-block truncate">Full Name</Text>
        <Subtext>Age: 20</Subtext>
        <Subtext>Born: DD/MM/YY</Subtext>
        <Subtext>Behaviour: Excellent</Subtext>
        <Text className="pt-2">Note: 19.75/20</Text>
        <Button className="mt-1 p-1 self-center bg-amber-300 w-[98%] rounded-lg">+ Add Mischief</Button>
      </Card>
      <PlusCard />
    </div>
  );
}

function PlusCard() {
  return (
    <Card className="flex justify-center items-center text-black dark:text-white">
      <button className="font-bold text-3xl outline-1 outline-black/20 dark:outline-white/20 rounded-full p-3 pb-4 pl-5 pr-5 hover:cursor-pointer">+</button>
    </Card>
  );
}

const Subtext: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <span className="text-sm text-zinc-700 dark:text-zinc-500">{children}</span>
  );
};

export default Dashboard;