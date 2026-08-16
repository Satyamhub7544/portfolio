import { memo } from "react";
import { RiReactjsLine } from "react-icons/ri";
import { BsJavascript } from "react-icons/bs";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiGsap } from "react-icons/si";
import { PiFramerLogoFill } from "react-icons/pi";
import { TbBrandGit } from "react-icons/tb";
import { TbBrandGithubFilled } from "react-icons/tb";
import { TbBrandThreejs } from "react-icons/tb";
import { FaHtml5 } from "react-icons/fa";
import { FaCss } from "react-icons/fa6";
import { TbBrandReactNative } from "react-icons/tb";

const Page2 = () => {
  return (
    <div className="skills flex text-white flex-col items-center justify-center font-grotesk  bg-[#111]/20 backdrop-blur-xs ">
      <h1 className="text-3xl text-white" >technologies-i-work-with</h1>
      <div className="tools flex text-green-500 text-5xl gap-4 flex-wrap mt-9 w-[90%]  p-5 items-center justify-center" >
        <div className="tool">
          <RiReactjsLine />
        </div>
        <div className="tool">
          <BsJavascript />
        </div>
        <div className="tool">
          <RiTailwindCssFill />
        </div>
        <div className="tool">
          <SiGsap />
        </div>
        <div className="tool">
          <PiFramerLogoFill />
        </div>
        <div className="tool">
          <TbBrandGit />
        </div>
        <div className="tool">
          <TbBrandGithubFilled />
        </div>
        <div className="tool">
          <TbBrandThreejs />
        </div>
        <div className="tool">
          <FaHtml5 />
        </div>
        <div className="tool">
          <FaCss />
        </div>
        <div className="tool">
          <TbBrandReactNative />
        </div>
      </div>
    </div>
  );
};

export default memo(Page2);
