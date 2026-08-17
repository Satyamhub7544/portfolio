import { memo, } from "react";
import Nav from "../Forgrond/Nav";
import Cards from "../Forgrond/Cards";

import Page1 from "../pages/Page1";
import Page2 from "../pages/Page2";
import Page3 from "../pages/Page3";
import Page4 from "../pages/Page4";
import Page5 from "../pages/Page5";



const Forground = () => {
 

  return (
    <>
      <div className="main min-h-screen relative z- top-0 left-0 ">
        <Nav />
        <Cards />
      </div>
      <div className="pages relative h-full w-full  z-10">
        <Page1 />
        <Page2 />
        <Page3 />
        <Page4 />
        <Page5 />
      </div>
    </>
  );
};

export default memo(Forground);
