import { GOOGLE_AUTH_URL } from "@utils/constants";
import { useEffect, useState } from "react";
import { validatePassword, validateUsernameOrEmail } from "@utils/validator";
import { API } from "@api";
import { ErrorManager } from "@helpers/Error";
import { validateUser } from "@utils/api";
import Button from "@components/Button";
import Input from "@components/Input";
import Text from "@components/Text";
import type { AuthLoginBody } from "@core/body";

function SignIn() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string>("");
  
  const errors = ErrorManager.getClass("SignIn");
  const itemWidth = "w-[86vw] md:w-[43vw]";
  const signInStyle = `${itemWidth} transition h-10`;

  function getLoginData(): AuthLoginBody {
    if (identifier.includes("@")) {
      return { password, email: identifier };
    }
    
    return { password, username: identifier };
  }

  async function onSignInClick() {
    setLoading(true);
    setDisabled(true);

    const resp = await API.authentication.login(getLoginData());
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

  function onIdentifierChange(e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
    const newIdentifier = e.target.value;
    validateField("identifier", validateUsernameOrEmail(newIdentifier));
    setIdentifier(newIdentifier);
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
    errors.set("identifier", "Username/Email field is empty.");
    errors.set("password", "Password field is empty.");

    void (async() => { await validateUser("ok", "/dashboard"); })();
  }, [errors]);

  return (
    <div className="flex flex-col items-center rounded-lg w-[93vw] md:w-[47vw] mt-10 m-auto bg-neutral outline-1 outline-primary shadow-md">
      <Text className="font-black text-3xl mb-8 mt-3">Sign In</Text>
      <div className="flex flex-col items-center space-y-3">
        <Input disabled={loading} placeholder="Username/Email..." value={identifier} onChange={onIdentifierChange} className={itemWidth} />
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