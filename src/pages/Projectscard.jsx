import { memo } from "react";
import svg from "../assets/project.svg";
import { FaExternalLinkAlt } from "react-icons/fa";

const Projectscard = () => {
  return (
    <div className="projectscard   w-[280px] mt-7 rounded-2xl p-3 bg-amber-50">
      <div className="projectscontent">
        <div className="svg h-15 w-15 mb-3">
          <img src={svg} />
        </div>
        <h1 className="text-2xl mb-3">Card mini-app</h1>
        <div className="about font-Inter text-xs mb-3">
          <p>Create and delete our cards </p>
          <p>Drag your cards over screen </p>
          <p> use Local Storage </p>
        </div>

        <div className="tools flex font-Inter text-sm flex-wrap gap-2 ">
          <p className="p-1 bg-green-800/30 px-2 rounded-xl">React.js</p>
          <p className="p-1 bg-green-800/30 px-2 rounded-xl">Tailwind CSS</p>
          <p className="p-1 bg-green-800/30 px-2 rounded-xl">Motion</p>
        </div>

        <a href="" className="text-blue-600 text-sm flex item-center gap-3 mt-3">
          go Live <FaExternalLinkAlt />
        </a>
      </div>
    </div>
  );
};

export default memo(Projectscard);
