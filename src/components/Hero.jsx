
import React, { useEffect } from "react";  
import AOS from "aos";                     
import "aos/dist/aos.css";                

export default function Hero() {

  useEffect(() => {
    AOS.init({
      duration: 800,   
      once: true,     
      easing: "ease-out-cubic", 
    });
  }, []); 

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center bg-gradient-to-r from-[#17153B] via-[#2E236C] to-[#17153B] text-white px-6"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

       
        <div data-aos="fade-right" className="text-center md:text-left">
          <h1 className="text-4xl text-stone-300 md:text-5xl font-bold mb-4">
          Hello, I’m Mirana, a computer science student.
          </h1>
          <p className="text-lg md:text-xl mb-6">
          I create projects that solve real-world problems, and I’m looking for an internship to learn even more and put my ideas into practice.
          </p>
          <a href="#contact" className="inline-block bg-[#C8ACD6] text-black px-6 py-3 rounded-lg font-semibold hover:bg-blue-500 transition">
            Contact me
          </a>
        </div>

       
        <div data-aos="fade-left" className="flex justify-center md:justify-end">
          <img
            src="./public/profil.jpg"
            alt="Photo de profil"
            className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-white shadow-lg"
          />
        </div>
      </div>

      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-full px-6">
        <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 text-gray-800">
            <div data-aos="fade-up" data-aos-delay="100" className="p-6 text-center border-r">
              <h3 className="text-2xl font-bold">React Native</h3>
              <p className="text-sm text-gray-500">Front-end</p>
            </div>
            <div data-aos="fade-up" data-aos-delay="200" className="p-6 text-center border-r">
              <h3 className="text-2xl font-bold">Tailwind</h3>
              <p className="text-sm text-gray-500">UI Design</p>
            </div>
            <div data-aos="fade-up" data-aos-delay="300" className="p-6 text-center border-r">
              <h3 className="text-2xl font-bold">Projets</h3>
              <p className="text-sm text-gray-500">Perso & école</p>
            </div>
            <div data-aos="fade-up" data-aos-delay="400" className="p-6 text-center">
              <h3 className="text-2xl font-bold">Stage</h3>
              <p className="text-sm text-gray-500">Disponible</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
