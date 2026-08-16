import { memo } from "react";
import "./App.css";
import Background from "./components/Background";
import Forground from "./components/Forground";


const App = () => {
  return (
    <div className="main h-full  w-full">
      <Background />
      <Forground />
      
    </div>
  );
};

export default memo(App);
