import { useEffect, useRef } from "react";
import { ArrowBigRight, Star } from "lucide-react";
import gsap from "gsap";
import Button from "../button/Button.tsx";

const FantasyFrame = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const star1Ref = useRef<HTMLDivElement>(null);
  const star2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(frameRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "top 50%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(titleRef.current, {
        y: -50,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(descRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(buttonRef.current, {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        delay: 0.7,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(star1Ref.current, {
        scale: 0,
        rotation: -180,
        opacity: 0,
        duration: 0.8,
        delay: 0.9,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(star2Ref.current, {
        scale: 0,
        rotation: 180,
        opacity: 0,
        duration: 0.8,
        delay: 1.1,
        ease: "back.out(2)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.to([star1Ref.current, star2Ref.current], {
        rotation: 360,
        duration: 4,
        repeat: -1,
        ease: "none",
        delay: 1.5,
      });

      gsap.to([star1Ref.current, star2Ref.current], {
        scale: 1.2,
        opacity: 1,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.5,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative max-w-xl w-full">
      <div
        ref={frameRef}
        className="relative border border-purple-300/30 p-1 rounded-3xl shadow-lg"
      >
        <div className="bg-gradient-to-br md:p-8 p-4 flex flex-col items-center gap-1 text-center from-purple-900/30 via-indigo-900/20 to-violet-900/10 backdrop-blur-2xl rounded-3xl">
          <h2
            ref={titleRef}
            className="text-4xl md:text-7xl font-black mb-4 text-white drop-shadow-2xl"
          >
            EPIC ADVENTURES
          </h2>
          <div className="flex items-center gap-4 w-full max-w-md">
            <div className="flex-1 h-px bg-white"></div>
            <Star className="text-yellow-400" />
            <div className="flex-1 h-px bg-white"></div>
          </div>
          <p
            ref={descRef}
            className="text-base md:text-lg text-white max-w-2xl leading-relaxed px-4"
          >
            Explore mystical lands, battle fierce enemies, and unlock legendary
            powers in this breathtaking fantasy adventure
          </p>
          <div ref={buttonRef}>
            <Button>
              <span className="flex items-center gap-3">
                Start Journey
                <ArrowBigRight className="transition-transform group-hover:translate-x-1" />
              </span>
            </Button>
          </div>
        </div>
      </div>

      <div
        ref={star1Ref}
        className="absolute -top-8 left-1/2 -translate-x-1/2 text-6xl"
      >
        <Star className="text-yellow-400 opacity-80" size={60} />
      </div>

      <div
        ref={star2Ref}
        className="absolute -bottom-6 left-10 -translate-x-1/2"
      >
        <Star className="text-yellow-400 opacity-80" size={60} />
      </div>
    </div>
  );
};

export default FantasyFrame;
