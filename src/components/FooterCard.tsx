import Text from "@components/Text";

function FooterCard() {
  return (
    <div className="flex flex-row justify-between mt-10 m-auto bg-neutral shadow-md rounded-md w-[98%] h-30 mb-2 outline-1 outline-primary">
      <div className="flex flex-col ml-2 h-full justify-center">
        <Text className="font-semibold">©2026 Reda Ialioune. All rights reserved.</Text>
      </div>
      <div className="flex flex-col mr-3 mt-2 text-right md:text-center"> 
        <Text className="text-xl font-black block">FamilyStats</Text>
        <Text>Made with Vite, React and TailwindCSS</Text>
        <Text>Made by Reda Ialioune</Text>
      </div>
    </div>
  );
}

export default FooterCard;