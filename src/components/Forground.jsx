import { memo, useEffect, useRef } from "react";
import Nav from "../Forgrond/Nav";
import Cards from "../Forgrond/Cards";

import Page1 from "../pages/Page1";
import Page2 from "../pages/Page2";
import Page3 from "../pages/Page3";
import Page4 from "../pages/Page4";
import Page5 from "../pages/Page5";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const Forground = () => {
  const main = useRef(null);

  useGSAP(
    () => {
      // Initial animation
      const tl = gsap.timeline();

      tl.from(".nav", {
        opacity: 0,
        y: -30,
        duration: 0.5,
        stagger: 0.2,
      });

      tl.from(".card", {
        opacity: 0,
        y: 30,
        duration: 0.5,
        stagger: 0.2,
      });

      // Scroll animation
      gsap.to(".card", {
        opacity: 0,
        scale: 0.8,
        scrollTrigger: {
          trigger: main.current,
          start: "top top",
          end: "50% top",
          scrub: 2,
        },
      });
    },
    {
      scope: main,
    },
  );

  return (
    <>
      <div ref={main} className="main h-full w-full relative z- top-0 left-0 ">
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
