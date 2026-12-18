import { memo } from "react";
import { RxArrowRight } from "react-icons/rx";
import { MdContacts } from "react-icons/md";
import { Link } from "react-router-dom";

const Cards = () => {
  return (
    <div className="card p-5 font-grotesk flex items-center flex-col gap-4 text-green-200 absolute  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  rounded-2xl">
      <div className="name ">
        <h1 className="text-6xl text-center whitespace-nowrap">
          Hi, I,m Satyam, a <br></br>
          <span className="text-green-400 font-times italic text-7xl ">
            Front-end{" "}
          </span>
          Developer
        </h1>
        <h2 className="text-x text-green-300/50 mt-[1rem] relative text-center">
          Passionate Frontend Web Development <br></br> with handon-experience
          building responsive web appllications
        </h2>
        <div className="viewbutton w-full   flex items-center justify-center gap-5 mt-7">
          <Link to="/projects">
            <button className="work p-2 bg-green-800 rounded-xl flex gap-3 items-center cursor-pointer">
              View My Work <RxArrowRight />
            </button>
          </Link>
          <Link to="/contact">
            <button className="work p-2 bg-blue-800 rounded-xl flex gap-3 items-center cursor-pointer">
              Contact Me <MdContacts />
            </button>
          </Link>
        </div>
      </div>
      {/* <div className="icons flex ">
        <div className="github  h-8 w-8 rounded-full overflow-hidden  ">
          <a href="https://github.com/Satyamhub7544" target="blank">
            <img src={github} />
          </a>
        </div>
        <div className="linkedin h-8 w-8 rounded-full overflow-hidden ml-[-10px] ">
          <a
            href="https://www.linkedin.com/in/satyam-kumar-04693a353"
            target="blank"
          >
            <img src={linkedin} />
          </a>
        </div>
        <div className="email h-8 w-8 rounded-full overflow-hidden ml-[-10px] ">
          <a
            href="https://mail.google.com/mail/u/0/#inbox?compose=new"
            target="blank"
          >
            <img src={email} className="text-white" />
          </a>
        </div>
        <div className="calls h-8 w-8 rounded-full overflow-hidden ml-[-10px] ">
          <img src={call} />
        </div>
      </div> */}
    </div>
  );
};

export default memo(Cards);
