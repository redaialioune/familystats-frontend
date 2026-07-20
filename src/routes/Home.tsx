import Button from "../components/Button";
import Text from "../components/Text";

function Home() {
  return (
    <div>
      <div className="flex flex-col space-y-3 items-center pt-12 pb-10">
        <Text className="text-7xl font-black">FamilyStats</Text>
        <Text>The best way to monitor your family's behaviour.</Text>
      </div>
      <div className="flex flex-row space-x-5 justify-center">
        <Button href="/signin" className="transition-transform text-lg rounded-md bg-sky-300 dark:bg-sky-800 p-2 w-32 hover:scale-105">Sign In</Button>
        <Button href="/signup" className="transition-transform text-lg rounded-md outline-dotted p-2 w-32 hover:scale-110">Sign Up</Button>
      </div>
      <div className="h-7" />
      <Text className="text-3xl font-black p-3 block text-center md:text-left">Questions & Answers</Text>
      <div className="flex flex-col space-y-2 pl-4">
        <Text className="text-lg font-bold">Why FamilyStats?</Text>
        <Text>Because FamilyStats allows you to monitor and note your children's behaviour without any struggle!</Text>
        
        <Text className="text-lg font-bold">Is this an application?</Text>
        <Text>No, FamilyStats is a website that can be accessed through all devices (phones, tablets, computers, ...)</Text>
      
        <Text className="text-lg font-bold">How is the data saved?</Text>
        <Text>All the data in FamilyStats is saved through a database.</Text>
      </div>
    </div>
  );
}

export default Home;