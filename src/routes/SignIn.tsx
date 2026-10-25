import { GOOGLE_AUTH_URL } from "@utils/constants";
import { useEffect, useState } from "react";
import { validatePassword, validateUsername } from "@utils/validator";
import { API } from "@api";
import { ErrorManager } from "@helpers/Error";
import { validateUser } from "@utils/api";
import Button from "@components/Button";
import Input from "@components/Input";
import Text from "@components/Text";

function SignIn() {
  const [validationLoading, setValidationLoading] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string>("");
  
  const errors = ErrorManager.getClass("SignIn");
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
      errors.set("global", `${resp.error}: ${resp.message}`);
      setErrorMsg(errors.getCurrent());
      setLoading(false);
      return;
    }

    window.location.href = "/dashboard";
  }

  function changeDisableState() {
    setErrorMsg(errors.getCurrent());
    setDisabled(errors.hasErrors());
  }

  function validateField(field: string, data: string | null) {
    errors.remove("global");
    if (data == null) {
      errors.remove(field);
      changeDisableState();
      return;
    }

    errors.set(field, data);
    changeDisableState();
  }

  function onUsernameChange(e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const newUsername = e.target.value;
    validateField("username", validateUsername(newUsername));
    setUsername(newUsername);
  }

  function onPasswordChange(e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const newPassword = e.target.value;
    validateField("password", validatePassword(newPassword));
    setPassword(newPassword);
  }

  useEffect(() => {
    ErrorManager.reset("SignIn");
  }, []);

  useEffect(() => {
    errors.set("username", "Username field is empty.");
    errors.set("password", "Password field is empty.");

    void (async() => { await validateUser("ok", "/dashboard", setValidationLoading); })();
  }, [errors]);

  if (validationLoading) {
    return (
      <div className="flex pt-10 h-[62vh] justify-center items-center">
        <Text className="font-black text-6xl md:text-8xl">Loading...</Text>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center rounded-lg w-[93vw] md:w-[47vw] mt-10 m-auto bg-neutral outline-1 outline-primary shadow-md">
      <Text className="font-black text-3xl mb-8 mt-3">Sign In</Text>
      <div className="flex flex-col items-center space-y-3">
        <Input disabled={loading} placeholder="Username..." value={username} onChange={onUsernameChange} className={itemWidth} />
        <Input disabled={loading} placeholder="Password..." value={password} onChange={onPasswordChange} className={itemWidth} type="password" />
        <Button style="accent" className={signInStyle} disabled={disabled} onClick={onSignInClick}>Sign In</Button>
        <Text className="text-center">{loading ? "Loading..." : ""}</Text>
      </div>
      <span className="text-red-500">{errorMsg}</span>
      <div className="flex flex-col items-center space-y-5 mt-2">
        <Text className="text-mist-600">— or —</Text>
        <Button disabled={loading} href={GOOGLE_AUTH_URL} style="accent" className={signInStyle}>Sign In With Google</Button>
      </div>
      <div className="h-5" />
    </div>
  );
}

export default SignIn;