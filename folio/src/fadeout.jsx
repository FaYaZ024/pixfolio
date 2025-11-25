import React, { useRef, useEffect, useState } from "react";

function FadeOut({ children }) {
  const ref = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.4 });

    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1200 ease-[cubic-bezier(0.25,0.1,0.25,1)] transform ${
        visible
          ? "opacity-100 translate-x-0"
          : "opacity-0 -translate-x-20"
      }`}
    >
      {children}
    </div>
  );
}
export default FadeOut;