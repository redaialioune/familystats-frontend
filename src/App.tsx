import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import NavigationBar from "@components/NavigationBar";
import FooterCard from "@components/FooterCard";

import Home from "@routes/Home";
import SignIn from "@routes/SignIn";
import SignUp from "@routes/SignUp";
import Dashboard from "@dashboard/Main";
import NotFound from "@routes/NotFound";

function App() {
  useEffect(() => {
    document.body.classList.add("transition-colors", "duration-200");
  }, []);

  return (
    <BrowserRouter>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/signin" element={<SignIn/>} />
        <Route path="/signup" element={<SignUp/>} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="*" element={<NotFound/>} />
      </Routes>
      <FooterCard />
    </BrowserRouter>
  );
}

export default App;