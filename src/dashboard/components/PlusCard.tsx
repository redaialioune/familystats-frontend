import Card from "@components/Card";
import type React from "react";

function PlusCard({ onClick }: { onClick: React.MouseEventHandler<HTMLButtonElement> }) {
  return (
    <Card className="flex justify-center items-center text-black dark:text-white w-52 md:w-80">
      <button onClick={onClick} className="font-bold text-3xl outline-1 outline-black/20 dark:outline-white/20 rounded-full p-3 pb-4 pl-5 pr-5 hover:cursor-pointer">+</button>
    </Card>
  );
}

export default PlusCard;