import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import FirefliesWrapper from "./wrapper/FirefliesWrapper.tsx";
import HeroSection from "./components/sections/HeroSection.tsx";
import ModelSection from "./components/sections/ModelSection.tsx";
import LoadingScreen from "./components/sections/LoadingScreen.tsx";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  if (isLoading) {
    return (
      <FirefliesWrapper>
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      </FirefliesWrapper>
    );
  }

  return (
    <FirefliesWrapper>
      <HeroSection />
      <ModelSection />
    </FirefliesWrapper>
  );
}

export default App;
