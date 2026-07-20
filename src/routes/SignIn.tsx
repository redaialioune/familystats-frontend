import Button from "../components/Button";
import Input from "../components/Input";
import Text from "../components/Text";
import axios from "axios";
import { GOOGLE_SIGN_IN_URL, SIGN_IN_URL } from "../constants";
import { useRef, useState } from "react";

async function onSignInClick(
  usernameRef: React.RefObject<HTMLInputElement>,
  passwordRef: React.RefObject<HTMLInputElement>,
  setLoading: React.Dispatch<React.SetStateAction<boolean>>
) {
  // TODO: has to be validated to check if it contains sqlite injections
  setLoading(true);
  const data = await axios.post(SIGN_IN_URL, {
    username: usernameRef.current.value,
    password: passwordRef.current.value
  });

  console.log(data);
}

function SignIn() {
  const usernameRef = useRef(null) as unknown as React.RefObject<HTMLInputElement>;
  const passwordRef = useRef(null) as unknown as React.RefObject<HTMLInputElement>;
  const [loading, setLoading] = useState(false);

  return (
    <div className="flex flex-col items-center rounded-lg w-[57%] mt-10 m-auto bg-black/10 dark:bg-white/10">
      <Text className="font-black text-3xl mb-8 mt-3">Sign In</Text>
      <div className="flex flex-col space-y-3">
        <Input ref={usernameRef} placeholder="Username or email..." className="w-96" />
        <Input ref={passwordRef} placeholder="Password..." className="w-96" />
        <Button className="bg-sky-300 dark:bg-sky-600 disabled:bg-sky-500 disabled:dark:bg-sky-800 rounded-md h-10" disabled={loading} onClick={() => onSignInClick(usernameRef, passwordRef, setLoading)}>Sign In</Button>
        <Text className="text-center">{loading ? "Loading..." : ""}</Text>
      </div>
      <div className="flex flex-col items-center space-y-5 mt-2">
        <Text className="text-mist-600">— or —</Text>
        <Button href={GOOGLE_SIGN_IN_URL} className="bg-sky-300 dark:bg-sky-600 rounded-md h-10 w-96">Sign In With Google</Button>
      </div>
      <div className="h-5" />
    </div>
  );
}

export default SignIn;