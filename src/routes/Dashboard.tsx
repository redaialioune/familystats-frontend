import Card from "../components/Card";

function Dashboard() {
  return (
    <div className="flex flex-wrap gap-4 pt-4 justify-center">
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

export default Dashboard;