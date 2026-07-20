import Button from "./Button";
import Text from "./Text";

// sign up = create new account
function NavigationBar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/50 backdrop-opacity-95 w-full h-14 backdrop-blur-md dark:bg-black/50">
      <div className="flex flex-row justify-between p-4">
        <Text className="font-bold text-2xl leading-none">FamilyStats</Text>
        <div className="flex flex-row space-x-6 leading-none">
          <Button className="p-1 h-7" href="/signin">Sign In</Button>
          <Button className="outline-dotted rounded-md p-1 h-7" href="/signup">Sign Up</Button>
        </div>
      </div>
    </nav>
  );
}

export default NavigationBar;