
import { useState, useEffect } from "react";

const roles = [
  "Frontend Web Developer",
  "Responsive Web Designer",
  "MS Office Expert",
  "Diploma In English Language"
];

export default function AnimatedRole() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      // First hide the current title
      setVisible(false);

      // Then change the title and show the next one
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % roles.length);
        setVisible(true);
      }, 700);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center flex-nowrap gap-2 w-full min-w-0">
      <div className="relative h-10 sm:h-12 lg:h-14 flex-1 min-w-0 overflow-hidden">
        <span
          className={`
            absolute inset-0 flex place-content-center place-items-center
            whitespace-nowrap 
            text-lg sm:text-2xl lg:text-3xl
            font-bold text-cyan-500
            transition-all duration-700 ease-in-out 
            ${
              visible
                ? "translate-y-0 opacity-100"
                : "-translate-y-full opacity-0"
            }
          `}
        >
          {roles[currentIndex]}
        </span>
      </div>
    </div>
  );
}
