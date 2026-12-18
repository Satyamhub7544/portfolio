import { memo, useRef } from "react";
import logo from "../assets/man.png";
import { RiMenu4Fill } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import { RxArrowRight } from "react-icons/rx";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";

const Nav = () => {
  const tl = useRef();

  useGSAP(() => {
    const mobile = gsap.matchMedia();
    mobile.add("(max-width:600px)", () => {
      tl.current = gsap.timeline({ paused: true });
      tl.current.to(".nav2", {
        right: 0,
        duration: 0.5,
        delay: 0.5,
      });

      tl.current.from(".nav a", {
        opacity: 0,
        x: 50,
        duration: 0.5,
        stagger: 0.1,
      });

      tl.current.from(".cross", {
        opacity: 0,
      });
    });
  });

  return (
    <div className="nav w-full flex items-center justify-center font-Inter mt-3 fixed z-[100] top-0 text-green-300">
      <div className="box flex items-center justify-center gap-3 ">
        <div className="logo h-15 w-15 rounded-2xl bg-green-500/10 backdrop-blur-2xl overflow-hidden pt-1 ">
          <img src={logo} />
        </div>
        <div className="nav2 items-center justify-center flex px-6 py-4 bg-green-500/20 backdrop-blur-2xl rounded-2xl gap-7">
          <RxCross2
            onClick={() => tl.current?.reverse()}
            className="cross absolute right-5 text-5xl top-5 hidden"
          />
          <Link to="/">
            <p>Home</p>
            <RxArrowRight className=" arrow hidden" />
          </Link>
          <Link to="/about">
            <p>About</p>
            <RxArrowRight className=" arrow hidden" />
          </Link>

          <Link to="/projects">
            <p>Projects</p>
            <RxArrowRight className=" arrow hidden" />
          </Link>
          <Link to="/contact">
            <p>Contact</p>
            <RxArrowRight className=" arrow hidden" />
          </Link>
        </div>
        <RiMenu4Fill
          onClick={() => {
            tl.current?.play();
          }}
          className=" menu text-3xl display-none hidden cursor-pointer"
        />
      </div>
    </div>
  );
};

export default memo(Nav);
