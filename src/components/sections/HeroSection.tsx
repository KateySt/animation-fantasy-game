import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowBigDown } from "lucide-react";

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(
        titleRef.current,
        {
          y: 100,
          opacity: 0,
          scale: 0.8,
          duration: 1.5,
          delay: 0.5,
        },
        "-=1"
      ).from(
        scrollIndicatorRef.current,
        {
          opacity: 0,
          y: -20,
          duration: 1,
        },
        "-=0.5"
      );
      
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;

          if (titleRef.current) {
            gsap.to(titleRef.current, {
              y: progress * 150,
              opacity: 1 - progress * 0.6,
              scale: 1 - progress * 0.15,
              duration: 0.1,
            });
          }

          if (scrollIndicatorRef.current) {
            gsap.to(scrollIndicatorRef.current, {
              opacity: 1 - progress * 2,
              y: progress * 50,
              duration: 0.1,
            });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScroll = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >
      <div className="relative z-10 text-center flex flex-col items-center px-4 max-w-6xl mx-auto">
        <h1
          ref={titleRef}
          className="text-7xl md:text-9xl lg:text-[12rem] font-display font-black mb-8 bg-gradient-to-br from-purple-500 via-yellow-200 to-violet-700 bg-clip-text text-transparent will-change-transform"
        >
          FANTASY REALM
        </h1>
        <div
          ref={scrollIndicatorRef}
          className="cursor-pointer hover:scale-110 transition-transform"
          onClick={handleScroll}
        >
          <ArrowBigDown color="#dce775" size={40} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
