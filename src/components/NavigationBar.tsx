import { useEffect, useState } from "react";
import Button from "@components/Button";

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
          <Button className="p-1 h-7" href="/signin">Sign In</Button>
          <Button className="p-1 h-7" style="dotted" href="/signup">Sign Up</Button>
        </div>
      </div>
    </nav>
  );
}

export default NavigationBar;