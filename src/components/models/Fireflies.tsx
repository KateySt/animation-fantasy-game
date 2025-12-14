import { useEffect, useRef } from "react";
import { gsap } from "gsap";

type Props = {
  count?: number;
};

const Fireflies = ({ count = 30 }: Props) => {
  const firefliesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (firefliesRef.current) {
      const fireflies = firefliesRef.current.querySelectorAll(".firefly");
      fireflies.forEach((firefly) => {
        const duration = 5 + Math.random() * 4;
        const delay = Math.random() * 3;

        gsap.to(firefly, {
          motionPath: {
            path: [
              { x: 0, y: 0 },
              { x: (Math.random() - 0.5) * 200, y: -window.innerHeight * 0.3 },
              { x: (Math.random() - 0.5) * 300, y: -window.innerHeight * 0.6 },
              { x: (Math.random() - 0.5) * 200, y: -window.innerHeight },
            ],
            curviness: 1.5,
          },
          duration: duration,
          repeat: -1,
          delay: delay,
          ease: "none",
        });

        gsap.to(firefly, {
          opacity: 0.3 + Math.random() * 0.4,
          duration: 1 + Math.random() * 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: delay,
        });
      });
    }
  }, []);

  return (
    <div
      ref={firefliesRef}
      className="fixed inset-0 z-[9999] overflow-hidden pointer-events-none"
      style={{
        userSelect: "none",
        WebkitUserSelect: "none",
        MozUserSelect: "none",
      }}
    >
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="firefly absolute pointer-events-none select-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: "100%",
            userSelect: "none",
          }}
        >
          <div className="relative w-8 h-8 pointer-events-none">
            <div
              className="absolute inset-0 rounded-full blur-xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 235, 61, 0.4) 0%, rgba(255, 235, 61, 0.1) 50%, transparent 100%)",
              }}
            />
            <div
              className="absolute inset-2 rounded-full blur-md pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 251, 141, 0.6) 0%, rgba(255, 251, 141, 0.2) 70%, transparent 100%)",
              }}
            />
            <div
              className="absolute inset-3 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, rgba(255, 251, 141, 0.5) 60%, transparent 100%)",
                boxShadow: "0 0 20px rgba(255, 235, 61, 0.8)",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Fireflies;
