import { memo } from "react";
import { BsLightningFill } from "react-icons/bs";
import { IoRocket } from "react-icons/io5";
import { VscDebugConsole } from "react-icons/vsc";

const Page1 = () => {
  return (
    <div className=" page1  font-grotesk px-9 flex gap-5 justify-center  items-start min-h text-green-950  py-5">
      {/*about me*/}

      <div className="aboutme  bg-white p-4   w-250  rounded-2xl ">
        <div className="aboutmebox w-[80%]  shrink-0">
          <h1 className="text-2xl mb-2 text-green-700">aboout-me </h1>

          <p className="mb-1.5 text-2xl font-bold ">
            {" "}
            Passionste Frontend Web Development with hands-on experience{" "}
          </p>
          <p className="mb-1.5 text-sm">
            Hi I'm Satyam a Front-End Developer. Building responsive web
            applications using HTML, CSS, javaScript, React.js, Tailwind CSS
            Strond understanding of REST APIs, Git / Github and modern frontend
            development. curent learning Three.js ans GSAP
          </p>

          <div className="icons flex items-center gap-2 mt-7 flex-wrap ">
            <div className="clean flex items-center gap-2">
              <div className="icon p-3 rounded-xl text-green-700 bg-green-700/20 ">
                <IoRocket />
              </div>
              <div className="text">
                <p className=" font-bold "> Clean code</p>
                <p className="text-xs">
                  i write clean and <br></br>maintainable code.
                </p>
              </div>
            </div>
            <div className="fast flex items-center gap-2">
              <div className="icon p-3 rounded-xl text-green-700 bg-green-700/20">
                <BsLightningFill />
              </div>
              <div className="text">
                <p className=" font-bold ">Fast Learner</p>
                <p className="text-xs">
                  i love learning new<br></br>technologies.
                </p>
              </div>
            </div>
            <div className="solve flex  items-center gap-2">
              <div className="icon p-3 rounded-xl text-green-700 bg-green-700/20">
                <VscDebugConsole />
              </div>
              <div className="text">
                <p className=" font-bold "> Problem Solver</p>
                <p className="text-xs">
                  i enjoy solving real-world<br></br>problems.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="online mt-5 ">
          <div className="onlinemain ">
            <h1 className="mb-2 text-green-700">me-Online</h1>
            <div className="online1 flex gap-2">
              <p>1</p>
              <a
                className="text-blue-600"
                href="https://www.linkedin.com/in/satyam-kumar-04693a353"
                target="blank"
              >
                <p>linkedin</p>
              </a>
            </div>
            <div className="online1  flex gap-2">
              <p>2</p>
              <a
                className="text-blue-600"
                href="https://github.com/Satyamhub7544"
                target="blank"
              >
                <p>Github</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(Page1);
