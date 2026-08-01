import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import NavigationBar from "@components/NavigationBar";
import Home from "@routes/Home";
import FooterCard from "@components/FooterCard";
import SignIn from "@routes/SignIn";
import SignUp from "@routes/SignUp";
import Dashboard from "@dashboard/Main";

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
      </Routes>
      <FooterCard />
    </BrowserRouter>
  );
}

export default App;