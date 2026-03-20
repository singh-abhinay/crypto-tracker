import { useState, useEffect, useCallback } from "react";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  const toggleVisibility = useCallback(() => {
    if (window.scrollY > 300) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  });

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  return (
    <>
      {visible && (
        <button
          onClick={scrollToTop}
          style={{
            position: "fixed",
            bottom: "50px",
            right: "50px",
            padding: "10px 15px",
            fontSize: "16px",
            borderRadius: "50%",
            border: "none",
            backgroundColor: "oklch(0.52 0.27 276.71)",
            color: "#fff",
            cursor: "pointer",
            zIndex: 1000,
          }}
          aria-label="Scroll to top"
        >
          ⬆
        </button>
      )}
    </>
  );
}
