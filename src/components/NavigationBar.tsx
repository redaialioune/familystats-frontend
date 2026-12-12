import { useEffect, useRef, useState } from "react";
import { API } from "@api";
import type { User } from "@core/user";
import { faArrowAltCircleLeft, faHome, faTrashCan } from "@fortawesome/free-regular-svg-icons";
import Button from "@components/Button";
import Skeleton from "./Skeleton";
import ContextMenu from "@context-menu/ContextMenu";
import ContextMenuButton from "@context-menu/ContextMenuButton";
import ContextButton from "@context-menu/ContextButton";
import { baseClick } from "@context-menu/logic";

function NavigationBar() {
  const [iconTheme, setIconTheme] = useState<string>("/sun.svg");

  function setBackgroundColor(theme?: string) {
    if (theme == "dark") {
      document.body.classList.add("dark");
      setIconTheme("/sun.svg");
      return;
    }

    document.body.classList.remove("dark");
    setIconTheme("/moon.svg");
  }

  function switchTheme() {
    const reverse = localStorage.getItem("theme") == "dark" ? "light" : "dark";
    localStorage.setItem("theme", reverse);
    setBackgroundColor(reverse);
  }

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme") ?? "dark";
    // is this the best hack of 2026?
    (() => { setBackgroundColor(storedTheme); })();
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-black/20 backdrop-opacity-95 w-full h-14 backdrop-blur-lg">
      <div className="flex flex-row justify-between pl-3 pr-3 pt-3">
        <Button href="/" className="font-bold text-2xl leading-none">FamilyStats</Button>
        <div className="flex flex-row space-x-6 leading-none">
          <Button onClick={switchTheme}>
            <img className="w-6 h-6 mt-0.5" src={iconTheme} />
          </Button>
          <NavigatorBarRightSide />
        </div>
      </div>
    </nav>
  );
}

function AvatarContextMenu({ ctxMenu }: { ctxMenu: React.RefObject<HTMLDivElement | null> }) {
  async function logout() {
    if (!baseClick(ctxMenu)) return;
    await API.account.logout();
    window.navigation.reload();
  }

  async function deleteAccount() {
    if (!baseClick(ctxMenu)) return;
    await API.account.delete();
    window.navigation.reload();
  }
  
  return (
    <ContextMenu ref={ctxMenu} className="-ml-40 mt-10 w-50 md:w-50">
      <ContextMenuButton icon={faHome} text="Dashboard" href="/dashboard" />
      <ContextMenuButton icon={faArrowAltCircleLeft} text="Logout" onClick={logout} />
      <ContextMenuButton icon={faTrashCan} style="red" text="Delete Account" onClick={deleteAccount} />
    </ContextMenu>
  );
}

function NavigationBarAvatar({ user }: { user: User }) {
  const ctxMenu = useRef<HTMLDivElement>(null);
  return (
    <div className="flex flex-col items-center">
      <ContextButton className="p-1 pt-1.5 h-7 flex items-center" ctxMenu={ctxMenu}>
        <img className="h-7 w-7 rounded-full" src={user.photo ?? "/avatar.svg"} />
      </ContextButton>
      <AvatarContextMenu ctxMenu={ctxMenu} />
    </div>
  );
}

function NavigatorBarRightSide() {
  const [loading, setLoading] = useState<boolean>(true);
  const [user, setUser] = useState<User | null>(null);

  // please ignore this ugly code
  useEffect(() => {
    (async() => {
      const user = await API.user.get();
      if (user.status == "ok") setUser(user.data);
      setLoading(false);
    })();
  }, []);

  if (user !== null) {
    return (<NavigationBarAvatar user={user} />);
  }

  if (loading) {
    return (<Skeleton className="h-7 w-7 rounded-full" />);
  }

  return (
    <div className="flex flex-row space-x-3">
      <Button className="p-1 h-7" href="/signin">Sign In</Button>
      <Button className="p-1 h-7" style="dotted" href="/signup">Sign Up</Button>
    </div>
  );
}

export default NavigationBar;