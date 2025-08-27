import React from "react";
import useScrollAnimation from "../useScrollAnimation";

function About({ content }) {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section
      ref={ref}
      className={`about fade-section ${isVisible ? "visible" : ""}`}
      id="about"
    >
      <h2>{content.aboutTitle}</h2>
      <p>{content.aboutDesc}</p>
    </section>
  );
}

export default About;
