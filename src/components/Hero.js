import React from "react";

function Hero({ content }) {
  return (
    <section className="hero" id="hero">
      <h1>{content.heroTitle}</h1>
      <p>{content.heroDesc}</p>
      <a href="#contact" className="scroll-btn">↓ Scroll Down</a>
    </section>
  );
}

export default Hero;
