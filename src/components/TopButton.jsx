import React, { useState, useEffect } from "react";

const TopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 100) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth" 
    });
  };

  return (
    <div>
      {visible && (
        <button className="scrollBtn"
          onClick={scrollToTop}
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            border: "none",
            color: "white",
            fontSize: "20px",
            cursor: "pointer",
            boxShadow: "0 2px 10px rgba(0,0,0,0.3)"
          }}
        >
          ↑
        </button>
      )}
    </div>
  );
};

export default TopButton;
