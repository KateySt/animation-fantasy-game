import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import FirefliesWrapper from "./wrapper/FirefliesWrapper";
import HeroSection from "./components/sections/HeroSection";
import ModelSection from "./components/sections/ModelSection";
import LoadingScreen from "./components/sections/LoadingScreen";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isLoading) {
      ScrollTrigger.refresh();
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
    document.body.style.overflow = isLoading ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  return (
    <FirefliesWrapper>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <main
        className={`
          transition-opacity duration-700 ease-out
          ${isLoading ? "opacity-0 pointer-events-none" : "opacity-100"}
        `}
      >
        <HeroSection />
        <ModelSection />
      </main>
    </FirefliesWrapper>
  );
}

export default App;

