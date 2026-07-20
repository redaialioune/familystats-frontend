import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavigationBar from "./components/NavigationBar";
import Home from "./routes/Home";
import FooterCard from "./components/FooterCard";
import SignIn from "./routes/SignIn";

function App() {
  return (
    <BrowserRouter>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/signin" element={<SignIn/>} />
      </Routes>
      <FooterCard />
    </BrowserRouter>
  );
}

export default App;