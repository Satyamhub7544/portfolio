import { memo } from "react";
import gradient from "../assets/vecteezy_abstract-spots-gradient_9343814.png";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

const Background = () => {
  useGSAP(() => {
    gsap.to(".gradient1", {
      y: "-2%",
      duration:6,
      delay: 1,
      repeat: -1,
      yoyo: true,
      ease: "linear",
    });

    gsap.to(".gradient2", {
      y: "-2%",
      duration: 6,
      delay: 1,
      repeat: -1,
      yoyo: true,
      ease: "linear",
    });
  });

  return (
    <div className="background h-full w-full z-0 fixed top-0 left-0 bg-[radial-gradient(ellipse_at_top_left,#d9ff84_0%,#21d97b_30%,#0d8c57_55%,transparent_55%),radial-gradient(ellipse_at_bottom_right,#d9ff84_0%,#21d97b_30%,#0d8c57_55%,transparent_55%),#03281c]">
      <div className="gradient1 absolute -top-[20%] -left-[10%] h-[100%] w-[50%] opacity-70  ">
        <img src={gradient} className="h-full w-full  object-contain" />
      </div>
      <h1 className="text-[25vw] text-blue-900/8 font-grotesk font-extrabold absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-nowrap">
        Creative
      </h1>
      <div className="gradient2 absolute -bottom-[20%] -right-[20%] h-[100%] w-[50%] opacity-70  rotate-120  ">
        <img src={gradient} className="h-full w-full  object-contain " />
      </div>
    </div>
  );
};

export default memo(Background);
