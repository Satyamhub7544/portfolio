import { memo } from "react";
import Projectscard from "./Projectscard";
import { RxArrowRight } from "react-icons/rx";
// import { Link } from "react-router-dom";

const Page3 = () => {
  return (
    <div className=" projdect-main  min-h-screen flex flex-col gap-3 items-center font-grotesk p-4 justify-center">
      <h1 className="text-3xl text-white"> experiments-&-Creations </h1>
      <div className="projectsSection flex gap-4 flex-wrap justify-center  ">
        <Projectscard />
        <Projectscard />
        <Projectscard />
        <Projectscard />
      </div>

      <div className="allproject  ">
        {/* <Link to="/allprojects"> */}
          {" "}
          <button className="px-6 py-3 text-white bg-blue-600 flex gap-3 items-center mt-9 rounded-2xl">
            All Projects <RxArrowRight />
          </button>
        {/* </Link> */}
      </div>
    </div>
  );
};

export default memo(Page3);
