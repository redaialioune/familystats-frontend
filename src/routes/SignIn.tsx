import { GOOGLE_AUTH_URL } from "@utils/constants";
import { useState } from "react";
import { validatePassword, validateUsername } from "@utils/validator";
import Button from "@components/Button";
import Input from "@components/Input";
import Text from "@components/Text";
import { API } from "@api";

function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const [error, setError] = useState("");

  const itemWidth = "w-[86vw] md:w-[43vw]";
  const signInStyle = `${itemWidth} transition h-10`;

  function reset() {
    setDisabled(false);
    setLoading(false);
  }

  async function onSignInClick() {
    reset();
    setError("");

    const resp = await API.user.login({
      username: username,
      password: password
    });

    if (resp.status == "error") {
      reset();
      setError(`${resp.error}: ${resp.message}`);
      return;
    }

    window.location.href = "/dashboard";
  }

  function canBeEnabled(_error: string, _username: string, _password: string) {
    if (_error != "") return false;
    if (_username.length < 3) return false;
    if (_password.length < 3) return false;
    return true;
  }

  function changeDisableState(
    _error: string = error,
    _username: string = username,
    _password: string = password
  ) {
    const allowed = canBeEnabled(_error, _username, _password);
    setDisabled(!allowed);
  }

  function onUsernameChange(e: React.FocusEvent<HTMLInputElement, Element>) {
    const newUsername = e.target.value;
    const newError = checkIssues(username, validateUsername);
    setUsername(newUsername);
    setError(newError);

    changeDisableState(newError, newUsername);
  }

  function onPasswordChange(e: React.FocusEvent<HTMLInputElement, Element>) {
    const newPassword = e.target.value;
    const newError = checkIssues(password, validatePassword);
    setPassword(newPassword);
    setError(newError);

    changeDisableState(newError, username, newPassword);
  }

  function checkIssues(value: string, fn: (z: string) => string[] | undefined): string {
    const issues = fn(value);
    if (issues == null || issues.length == 0) {
      return "";
    }

    return issues[0];
  }

  return (
    <div className="flex flex-col items-center rounded-lg w-[93vw] md:w-[47vw] mt-10 m-auto bg-neutral outline-1 outline-primary shadow-md">
      <Text className="font-black text-3xl mb-8 mt-3">Sign In</Text>
      <div className="flex flex-col items-center space-y-3">
        <Input disabled={loading} placeholder="Username..." value={username} onChange={(e) => setUsername(e.target.value)} className={itemWidth} onBlur={onUsernameChange} />
        <Input disabled={loading} placeholder="Password..." value={password} onChange={(e) => setPassword(e.target.value)} className={itemWidth} onBlur={onPasswordChange} type="password" />
        <Button style="accent" className={signInStyle} disabled={disabled} onClick={onSignInClick}>Sign In</Button>
        <Text className="text-center">{loading ? "Loading..." : ""}</Text>
      </div>
      <span className="text-red-500">{error == "" ? "" : `ⓘ ${error}`}</span>
      <div className="flex flex-col items-center space-y-5 mt-2">
        <Text className="text-mist-600">— or —</Text>
        <Button disabled={loading} href={GOOGLE_AUTH_URL} style="accent" className={signInStyle}>Sign In With Google</Button>
      </div>
      <div className="h-5" />
    </div>
  );
}

export default SignIn;