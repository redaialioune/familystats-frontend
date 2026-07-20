import Button from "../components/Button";
import Input from "../components/Input";
import Text from "../components/Text";

function SignIn() {
  return (
    <div className="flex flex-col items-center rounded-md w-[86%] mt-12 m-auto bg-black/10 dark:bg-white/10">
      <Text className="font-black text-3xl mb-8">Sign In</Text>
      <div className="flex flex-col space-y-3">
        <Input placeholder="Username or email..." />
        <Input placeholder="Password..." />
        <Button className="bg-sky-300 dark:bg-sky-600 rounded-md h-10">Sign In</Button>
      </div>
      <div className="h-4" />
    </div>
  );
}

export default SignIn;