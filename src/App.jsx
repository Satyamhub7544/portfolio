import { memo } from "react";
import "./App.css";
import Background from "./components/Background";
import Forground from "./components/Forground";
// import Allproject from "./pages/Allproject";
// import { Routes, Route } from "react-router-dom";
// import Page1 from "./pages/Page1";
// import Page3 from "./pages/Page3";
// import Page4 from "./pages/Page4";

const App = () => {
  return (
    <>
      {/* <Routes>
        <Route path="/allprojects" element={<Allproject />}></Route>
      </Routes> */}
      <div className="main h-full  w-full">
        <Background />
        <Forground />
      </div>
    </>
  );
};

export default memo(App);
