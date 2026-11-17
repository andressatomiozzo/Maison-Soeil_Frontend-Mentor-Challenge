import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles/css/index.css";
import Aside from "./components/Aside/Aside";
import YourStay from "./Pages/YourStay/YourStay";
import TheHouse from "./Pages/TheHouse/TheHouse";
import AroundTown from "./Pages/AroundTown/AroundTown";
import Breakfast from "./Pages/Breakfast/Breakfast";
import Messages from "./Pages/Messages/Messages";

const App = () => {
  return (
    <BrowserRouter>
      <Aside />
      <Routes>
        <Route path="/" element={<YourStay/>} />
        <Route path="thehouse" element={<TheHouse/>} />
        <Route path="aroundtown" element={<AroundTown/>} />
        <Route path="breakfast" element={<Breakfast/>} />
        <Route path="messages" element={<Messages/>} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
