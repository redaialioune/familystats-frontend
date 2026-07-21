import type { SignInServerResponse } from "../types";
import { GOOGLE_OAUTH_URl, SIGN_IN_URL } from "../constants";
import { useState } from "react";
import { validatePassword, validateUsername } from "../utils";
import Button from "../components/Button";
import Input from "../components/Input";
import Text from "../components/Text";
import axios from "axios";

function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const [error, setError] = useState("");

  function reset() {
    setDisabled(false);
    setLoading(false);
  }

  async function onSignInClick() {
    setLoading(true);
    setDisabled(true);
    setError("");

    const response = await axios.post(SIGN_IN_URL, {
      username: username,
      password: password
    }, { withCredentials: true }).catch(err => {
      setError(err);
      return null;
    });

    // TODO: disable password and username inputs

    if (response == null) {
      reset();
      return;
    }

    if (response.status != 200) {
      reset();
      setError(response.statusText);
      return;
    }

    const data: SignInServerResponse = response.data;
    if (data.status == "error") {
      reset();
      setError(data.message);
      return;
    }

    window.location.href = "/dashboard";
  }

  function tryEnable() {
    if (error != "") return;
    if (password.length < 3) return;
    if (username.length < 3) return;
    setDisabled(false);
  }

  function handleBlur(value: string, fn: (z: string) => string[] | undefined) {
    const issues = fn(value);
    if (issues == null || issues.length == 0) {
      setError("");
      tryEnable();
      return;
    }

    setError(issues[0]);
  }

  return (
    <div className="flex flex-col items-center rounded-lg w-[47vw] mt-10 m-auto bg-black/10 dark:bg-white/10">
      <Text className="font-black text-3xl mb-8 mt-3">Sign In</Text>
      <div className="flex flex-col items-center space-y-3">
        <Input placeholder="Username..." value={username} onChange={(e) => setUsername(e.target.value)} className="w-[43vw]" onBlur={() => handleBlur(username, validateUsername)} />
        <Input placeholder="Password..." value={password} onChange={(e) => setPassword(e.target.value)} className="w-[43vw]" onBlur={() => handleBlur(password, validatePassword)} type="password" />
        <Button className="bg-sky-300 dark:bg-sky-600 disabled:bg-sky-500 disabled:dark:bg-sky-800 rounded-md h-10 w-[43vw]" disabled={disabled} onClick={onSignInClick}>Sign In</Button>
        <Text className="text-center">{loading ? "Loading..." : ""}</Text>
      </div>
      <span className="text-red-500">{error == "" ? "" : `ⓘ ${error}`}</span>
      <div className="flex flex-col items-center space-y-5 mt-2">
        <Text className="text-mist-600">— or —</Text>
        <Button href={GOOGLE_OAUTH_URl} className="bg-sky-300 dark:bg-sky-600 rounded-md h-10 w-[43vw]">Sign In With Google</Button>
      </div>
      <div className="h-5" />
    </div>
  );
}

export default SignIn;