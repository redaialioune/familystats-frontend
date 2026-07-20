import Text from "../components/Text";

function Home() {
  return (
    <div className="bg-amber-50 dark:bg-black/85">
      <div className="flex flex-col space-y-3 items-center p-16">
        <Text className="text-7xl font-black">FamilyStats</Text>
        <Text>The best way to monitor your family's behaviour.</Text>
      </div>
      <div>
      </div>
      <div className="flex flex-col space-y-2 p-3">
        <Text className="text-lg font-bold">Why FamilyStats?</Text>
        <Text>Because FamilyStats allows you to monitor and note your children's behaviour without any struggle!</Text>
      </div>
    </div>
  );
}

export default Home;