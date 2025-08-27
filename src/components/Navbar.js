import React from "react";

function Navbar({ setLanguage }) {
  return (
    <nav className="navbar">
      <h2>MyBrand</h2>
      <div className="lang-buttons">
        <button onClick={() => setLanguage("en")}>EN</button>
        <button onClick={() => setLanguage("kn")}>ಕನ್ನಡ</button>
        <button onClick={() => setLanguage("te")}>తెలుగు</button>
      </div>
    </nav>
  );
}

export default Navbar;
