import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

type Props = {
  onComplete: () => void;
};

const LoadingScreen = ({ onComplete }: Props) => {
  const [progress, setProgress] = useState(0);

  const loaderRef = useRef<HTMLDivElement>(null);
  const percentageRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cursorFxRef = useRef<HTMLDivElement>(null);

  const progressValue = useRef({ value: 0 });

  useEffect(() => {
    if (!loaderRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(loaderRef.current, {
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
      });

      gsap.from(percentageRef.current, {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        ease: "back.out(1.7)",
      });

      gsap.from(progressBarRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1,
        delay: 0.4,
        ease: "power2.out",
      });

      gsap.to(progressValue.current, {
        value: 100,
        duration: 3,
        ease: "power2.out",
        onUpdate: () => {
          setProgress(Math.round(progressValue.current.value));
        },
        onComplete: () => {
          gsap.to(loaderRef.current, {
            opacity: 0,
            scale: 1.1,
            duration: 0.8,
            delay: 0.3,
            ease: "power2.in",
            onComplete,
          });
        },
      });
    }, loaderRef);

    return () => ctx.revert();
  }, [onComplete]);

  useEffect(() => {
    const container = cursorFxRef.current;
    if (!container) return;

    const handleMove = (e: MouseEvent) => {
      const particle = document.createElement("div");

      particle.className =
        "pointer-events-none absolute w-4 h-4 rounded-full bg-purple-300/70 blur-sm";

      particle.style.left = `${e.clientX}px`;
      particle.style.top = `${e.clientY}px`;

      container.appendChild(particle);

      gsap.fromTo(
        particle,
        { scale: 0.5, opacity: 1 },
        {
          scale: 2,
          opacity: 0,
          duration: 1.2,
          ease: "power2.out",
          onComplete: () => particle.remove(),
        }
      );
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-50 flex items-center justify-center"
    >
      <div
        ref={cursorFxRef}
        className="fixed inset-0 z-40 pointer-events-none"
      />

      <div className="relative z-10 text-center">
        <h1
          className="text-5xl md:text-7xl font-black mb-8 text-white will-change-transform"
          style={{
            background:
              "linear-gradient(135deg, #a855f7 0%, #dce775 30%, #9333ea 60%, #7e22ce 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          <span className="block">FANTASY</span>
          <span className="block">REALM</span>
        </h1>

        <div className="w-80 md:w-96 h-2 bg-white/10 rounded-full overflow-hidden mb-4">
          <div
            ref={progressBarRef}
            className="h-full bg-purple-400 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div
          ref={percentageRef}
          className="text-4xl md:text-6xl font-bold text-white"
        >
          {progress}%
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
