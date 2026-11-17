import { BrowserRouter, Routes, Route } from "react-router-dom";
import Aside from "./components/Aside/Aside";
import YourStay from "./Pages/YourStay/YourStay";
import TheHouse from "./Pages/TheHouse/TheHouse";
import AroundTown from "./Pages/AroundTown/AroundTown";
import Breakfast from "./Pages/Breakfast/Breakfast";
import Messages from "./Pages/Messages/Messages";

import useMedia from "./hooks/useMedia";

import "./styles/css/index.css";

const App = () => {
  const media40rem = useMedia("(max-width: 40rem)");

  return (
    <BrowserRouter>
      <Aside />
        <Routes>
          <Route path="/" element={<YourStay />} />
          <Route path="thehouse" element={<TheHouse />} />
          <Route path="aroundtown" element={<AroundTown />} />
          <Route path="breakfast" element={<Breakfast />} />
          <Route path="messages" element={<Messages />} />
        </Routes>
    </BrowserRouter>
  );
};

export default App;
