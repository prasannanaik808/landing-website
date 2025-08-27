import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ContactForm from "./components/ContactForm";
import "./App.css";

function App() {
  const [language, setLanguage] = useState("en");

  const translations = {
    en: {
      heroTitle: "Welcome to Our Landing Page",
      heroDesc: "We help you grow your business with amazing solutions.",
      aboutTitle: "About Us",
      aboutDesc: "We are a team of professionals delivering quality services.",
      contactTitle: "Contact Us",
      submit: "Submit",
    },
    kn: {
      heroTitle: "ನಮ್ಮ ಲ್ಯಾಂಡಿಂಗ್ ಪುಟಕ್ಕೆ ಸುಸ್ವಾಗತ",
      heroDesc: "ಅದ್ಭುತ ಪರಿಹಾರಗಳಿಂದ ನಿಮ್ಮ ವ್ಯವಹಾರವನ್ನು ಬೆಳೆಸಲು ನಾವು ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.",
      aboutTitle: "ನಮ್ಮ ಬಗ್ಗೆ",
      aboutDesc: "ಗುಣಮಟ್ಟದ ಸೇವೆಗಳನ್ನು ಒದಗಿಸುವ ವೃತ್ತಿಪರರ ತಂಡವಾಗಿದ್ದೇವೆ.",
      contactTitle: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
      submit: "ಸಲ್ಲಿಸು",
    },
    te: {
      heroTitle: "మా ల్యాండింగ్ పేజీకి స్వాగతం",
      heroDesc: "అద్భుతమైన పరిష్కారాలతో మీ వ్యాపారాన్ని అభివృద్ధి చేయడంలో మేము సహాయపడతాము.",
      aboutTitle: "మా గురించి",
      aboutDesc: "మేము నాణ్యమైన సేవలను అందించే ప్రొఫెషనల్స్ బృందం.",
      contactTitle: "మమ్మల్ని సంప్రదించండి",
      submit: "సబ్మిట్",
    },
  };

  const content = translations[language];

  return (
    <div>
      <Navbar setLanguage={setLanguage} />
      <Hero content={content} />
      <About content={content} />
      <ContactForm content={content} />
    </div>
  );
}

export default App;
