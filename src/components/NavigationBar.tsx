import Text from "./Text";

// sign up = create new account
function NavigationBar() {
  return (
    <nav className="sticky z-50 bg-white backdrop-opacity-65 w-full h-14 backdrop-blur-md dark:bg-black">
      <div className="flex flex-row justify-between p-4">
        <Text className="font-bold text-2xl leading-none">FamilyStats</Text>
        <div className="flex flex-row space-x-6 leading-none">
          <button className="text-black cursor-pointer dark:text-white p-1 h-7">Sign In</button>
          <button className="text-black cursor-pointer dark:text-white outline-dotted rounded-md p-1 h-7">Sign Up</button>
        </div>
      </div>
    </nav>
  );
}

export default NavigationBar;