import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import NavigationBar from "@components/NavigationBar";
import FooterCard from "@components/FooterCard";

import Home from "@routes/Home";
import SignIn from "@routes/SignIn";
import SignUp from "@routes/SignUp";
import NotFound from "@routes/NotFound";
import Dashboard from "@dashboard/Main";
import MischiefPage from "@dashboard/MischiefPage";
import MemberSettings from "@dashboard/MemberSettings";

function App() {
  useEffect(() => {
    if (localStorage.getItem("theme") === null) {
      const preferDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      localStorage.setItem("theme", preferDark ? "dark" : "light");
    }

    setTimeout(() => {
      document.body.classList.add("transition-colors", "duration-100");
    }, 1);
  }, []);

  return (
    <BrowserRouter>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/signin" element={<SignIn/>} />
        <Route path="/signup" element={<SignUp/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/dashboard/:id/mischiefs" element={<MischiefPage/>} />
        <Route path="/dashboard/:id/settings" element={<MemberSettings/>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>
      <FooterCard />
    </BrowserRouter>
  );
}

export default App;