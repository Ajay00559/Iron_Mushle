import { useEffect, useRef } from "react";
import lottie from "lottie-web";

import LottieCatAnimation from "../assets/NewLoader2.json";

export const Loader = () => {
  const lottieContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (lottieContainerRef.current) {
      // Initialize the Lottie animation
      const lottieInstance = lottie.loadAnimation({
        container: lottieContainerRef.current, // The container to render the animation
        animationData: LottieCatAnimation, // The imported animation JSON
        renderer: "svg", // Render type (svg, canvas, or html)
        loop: true, // Set to true if you want the animation to loop
        autoplay: true, // Set to true if you want the animation to play automatically
      });

      // Cleanup when the component unmounts
      return () => {
        lottieInstance.destroy();
      };
    }
  }, []);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
      }}
      className="absolute z-10 bg-slate-300/30 w-full h-full mt-0"
    >
      <div
        style={{ width: "400px", height: "540px" }}
        className="absolute "
        ref={lottieContainerRef}
      ></div>
    </div>
  );
};

export const LoaderWrapper = ({
  loading,
  children,
}: {
  loading: boolean;
  children: React.ReactNode;
}) => {
  return loading ? <Loader /> : <>{children}</>;
};
