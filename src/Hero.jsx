import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const titleRef = useRef([]);
  const statsRef = useRef([]);
  const imageRef = useRef(null);

  useEffect(() => {
    // 🔤 Title animation (letter by letter)
    gsap.from(titleRef.current, {
      opacity: 0,
      y: 50,
      stagger: 0.05,
      duration: 1,
      ease: "power3.out",
    });

    // 📊 Stats animation
    gsap.from(statsRef.current, {
      opacity: 0,
      y: 30,
      stagger: 0.2,
      delay: 0.5,
    });

    // 🚗 Scroll animation (MAIN FEATURE 🔥)
    gsap.to(imageRef.current, {
      x: 500,
      scrollTrigger: {
        trigger: imageRef.current,
        start: "top center",
        end: "bottom top",
        scrub: 1, // smooth scroll
      },
    });

    // ✨ Extra premium feel (optional but good)
    gsap.to(imageRef.current, {
      scale: 1.2,
      scrollTrigger: {
        trigger: imageRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  const title = "WELCOME ITZ FIZZ".split("");

  return (
    <section className="h-[200vh] bg-black text-white flex flex-col items-center justify-center">
      
      {/* 🔤 Headline */}
      <h1 className="text-4xl md:text-6xl tracking-widest flex flex-wrap justify-center">
        {title.map((char, i) => (
          <span key={i} ref={(el) => (titleRef.current[i] = el)}>
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </h1>

      {/* 📊 Stats */}
      <div className="flex gap-10 mt-10">
        {["98% Success", "120+ Projects", "50K Users"].map((item, i) => (
          <div
            key={i}
            ref={(el) => (statsRef.current[i] = el)}
            className="text-center"
          >
            <h2 className="text-xl md:text-2xl">{item}</h2>
          </div>
        ))}
      </div>

      {/* 🚗 Moving Image */}
      <img
        ref={imageRef}
        src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
        alt="car"
        className="w-[300px] md:w-[500px] mt-20 rounded-xl"
        style={{ willChange: "transform" }}
      />
    </section>
  );
};

export default Hero;