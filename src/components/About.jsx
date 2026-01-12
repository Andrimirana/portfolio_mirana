import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function About() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <section id="about" className="py-24 bg-[#17153B] px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Illustration */}
        <div data-aos="fade-right" className="flex justify-center">
          <img
            src="/illustration-about.svg"
            alt="Illustration développeur"
            className="w-72 md:w-96"
          />
        </div>

       
        <div data-aos="fade-left">
          <h2 className="text-3xl text-stone-200 md:text-4xl font-bold mb-6">
          About Me
          </h2>

          <p className="text-gray-200 mb-4 leading-relaxed">
          I’m a bachelor’s student in Information Systems, eager to learn, passionate, and self-disciplined, 
          working on diverse projects ranging from software development to web and system design.
          </p>

          <p className="text-gray-200 mb-6 leading-relaxed">
          I’m currently looking for an  <span className="font-semibold">internship</span> where I can learn, grow, and contribute to real-world projects.,
            
          </p>

          <a
            href="https://github.com/Andrimirana/"
            className="inline-block bg-[#C8ACD6] text-black px-6 py-3 rounded-lg font-semibold hover:bg-blue-500 transition"
          >
            Voir mes projets
          </a>
        </div>
      </div>
    </section>
  );
}
