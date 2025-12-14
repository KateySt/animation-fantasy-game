import { ReactNode, useRef } from "react";
import Fireflies from "../components/models/Fireflies.tsx";
import { useMobile } from "../hooks/useMobile.ts";

type Props = {
  children: ReactNode;
};

const FirefliesWrapper = ({ children }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useMobile();
  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="relative">
        {children}
      </div>

      <Fireflies count={isMobile ? 7 : 30} />
    </div>
  );
};

export default FirefliesWrapper;
