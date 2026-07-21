import Button from "../components/Button";
import Input from "../components/Input";
import Text from "../components/Text";
import axios from "axios";
import { GOOGLE_SIGN_IN_URL, SIGN_IN_URL } from "../constants";
import { useState } from "react";
import { validateUsername } from "../utils";

function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(true);

  async function onSignInClick() {
    setLoading(true);
    setDisabled(true);
    const data = await axios.post(SIGN_IN_URL, {
      username: username,
      password: password
    });

    // TODO: disable password and username inputs

    console.log(data);
  }

  function handleBlur(type: "password" | "username") {
    if (type == "password") {
      return;
    }

    const issues = validateUsername(username);
    if (issues == null || issues.length == 0) {
      return;
    }
  }

  return (
    <div className="flex flex-col items-center rounded-lg w-[47vw] mt-10 m-auto bg-black/10 dark:bg-white/10">
      <Text className="font-black text-3xl mb-8 mt-3">Sign In</Text>
      <div className="flex flex-col items-center space-y-3">
        <Input placeholder="Username..." value={username} onChange={(e) => setUsername(e.target.value)} onBlur={() => handleBlur("username")} className="w-[43vw]" />
        <Input placeholder="Password..." value={password} onChange={(e) => setPassword(e.target.value)} onBlur={() => handleBlur("password")} className="w-[43vw]" type="password" />
        <Button className="bg-sky-300 dark:bg-sky-600 disabled:bg-sky-500 disabled:dark:bg-sky-800 rounded-md h-10 w-[43vw]" disabled={disabled} onClick={onSignInClick}>Sign In</Button>
        <Text className="text-center">{loading ? "Loading..." : ""}</Text>
      </div>
      <div className="flex flex-col items-center space-y-5 mt-2">
        <Text className="text-mist-600">— or —</Text>
        <Button href={GOOGLE_SIGN_IN_URL} className="bg-sky-300 dark:bg-sky-600 rounded-md h-10 w-[43vw]">Sign In With Google</Button>
      </div>
      <div className="h-5" />
    </div>
  );
}

export default SignIn;