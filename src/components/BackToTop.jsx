import { useEffect, useState } from "react";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      className={`back-to-top ${
        visible ? "visible" : ""
      }`}
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      <span className="back-to-top-label">
        Back to top
      </span>

      <span className="back-to-top-icon">
        ↑
      </span>
    </button>
  );
}

export default BackToTop;