
import { useState, useEffect } from "react";

const images = [
  "/images/removedbg.png",
  "/images/present.jpg",
  "/images/third.jpg",
  "/images/mewithteacher.jpg",
  "/images/webCourse1.jpg",
];

export default function HeroImageSlider() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((previous) =>
        (previous + 1) % images.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className=" relative w-full xl:w-[560px] shrink-0 mx-auto ">

      {/* Large Image Container */}
      <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[650px]
                      overflow-hidden rounded-[28px]
                      border-[6px] border-teal-800 shadow-2xl">

        {images.map((image, index) => (
          <img
            key={image}
            src={image}
            alt={`Portfolio image ${index + 1}`}
            className={`absolute inset-0 w-full h-full object-cover object-center
              transition-opacity duration-3000 ease-in-out
              ${currentImage === index
                ? "opacity-100"
                : "opacity-0"
              }`}
          />
        ))}

      </div>

    </div>
  );
}
