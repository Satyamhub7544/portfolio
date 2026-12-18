import { memo } from "react";
import "./App.css";

import Forground from "./components/Forground";
import Allproject from "./pages/Allproject";

import Page1 from "./pages/Page1";
import Page3 from "./pages/Page3";
import Page4 from "./pages/Page4";

import { Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/allprojects" element={<Allproject />}></Route>
        <Route path="/" element={<Forground />}></Route>
        <Route path="/about" element={<Page1 />}></Route>
        <Route path="/projects" element={<Page3 />}></Route>
        <Route path="/contact" element={<Page4 />}></Route>
      </Routes>
      {/* <div className="main min-h-screen">
        <Forground />
      </div> */}
    </>
  );
};

export default memo(App);
