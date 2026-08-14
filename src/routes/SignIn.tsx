import { GOOGLE_AUTH_URL } from "@utils/constants";
import { useEffect, useState } from "react";
import { validatePassword, validateUsername } from "@utils/validator";
import { useError } from "../helpers/Error";
import { API } from "@api";
import Button from "@components/Button";
import Input from "@components/Input";
import Text from "@components/Text";

function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const errors = useError({
    "username": validateUsername,
    "password": validatePassword
  });

  const itemWidth = "w-[86vw] md:w-[43vw]";
  const signInStyle = `${itemWidth} transition h-10`;

  async function onSignInClick() {
    setLoading(true);
    setDisabled(true);

    const resp = await API.user.login({
      username: username,
      password: password
    });

    if (resp.status == "error") {
      errors.set(`${resp.error}: ${resp.message}`);
      setLoading(false);
      return;
    }

    window.location.href = "/dashboard";
  }

  function onUsernameChange(e: React.FocusEvent<HTMLInputElement, Element>) {
    const newUsername = e.target.value;
    errors.removeDefault();
    errors.validate("username", newUsername);
    setUsername(newUsername);
  }

  function onPasswordChange(e: React.FocusEvent<HTMLInputElement, Element>) {
    const newPassword = e.target.value;
    errors.removeDefault();
    errors.validate("password", newPassword);
    setPassword(newPassword);
  }

  useEffect(() => {
    function canBeEnabled() {
      if (errors.hasErrors()) return false;
      if (username.length < 3) return false;
      if (password.length < 3) return false;
      return true;
    }

    function changeDisableState() {
      const allowed = canBeEnabled();
      setDisabled(!allowed);
    }

    changeDisableState();
  }, [errors.errorsRecord, errors, username, password]);

  return (
    <div className="flex flex-col items-center rounded-lg w-[93vw] md:w-[47vw] mt-10 m-auto bg-neutral outline-1 outline-primary shadow-md">
      <Text className="font-black text-3xl mb-8 mt-3">Sign In</Text>
      <div className="flex flex-col items-center space-y-3">
        <Input disabled={loading} placeholder="Username..." value={username} onChange={(e) => setUsername(e.target.value)} className={itemWidth} onBlur={onUsernameChange} />
        <Input disabled={loading} placeholder="Password..." value={password} onChange={(e) => setPassword(e.target.value)} className={itemWidth} onBlur={onPasswordChange} type="password" />
        <Button style="accent" className={signInStyle} disabled={disabled} onClick={onSignInClick}>Sign In</Button>
        <Text className="text-center">{loading ? "Loading..." : ""}</Text>
      </div>
      <span className="text-red-500">{errors.getCurrent()}</span>
      <div className="flex flex-col items-center space-y-5 mt-2">
        <Text className="text-mist-600">— or —</Text>
        <Button disabled={loading} href={GOOGLE_AUTH_URL} style="accent" className={signInStyle}>Sign In With Google</Button>
      </div>
      <div className="h-5" />
    </div>
  );
}

export default SignIn;