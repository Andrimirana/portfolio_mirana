import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Skills() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <section id="skills" className="py-24 bg-[#17153B] px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 data-aos="fade-up" className="text-3xl text-stone-200 md:text-4xl font-bold mb-4">
        Languages & Technologies
        </h2>
        <p data-aos="fade-up" data-aos-delay="100" className="text-gray-200 mb-12">
        Languages and technologies I’ve worked with and used in both academic
         and practical projects.
        </p>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-10 place-items-center">
          <img data-aos="zoom-in" data-aos-delay="100" src="./public/html.png" alt="HTML" className="w-16 hover:scale-110 transition" />
          <img data-aos="zoom-in" data-aos-delay="200" src="./public/css-3.png" alt="CSS" className="w-16 hover:scale-110 transition" />
          <img data-aos="zoom-in" data-aos-delay="300" src="./public/js.png" alt="JavaScript" className="w-16 hover:scale-110 transition" />
          <img data-aos="zoom-in" data-aos-delay="400" src="./public/react.png" alt="React" className="w-16 hover:scale-110 transition" />
          <img data-aos="zoom-in" data-aos-delay="500" src="./public/tailwind.png" alt="Tailwind" className="w-16 hover:scale-110 transition" />
          <img data-aos="zoom-in" data-aos-delay="600" src="./public/php.png" alt="PHP" className="w-16 hover:scale-110 transition" />
          <img data-aos="zoom-in" data-aos-delay="700" src="./public/symfony.png" alt="Symfony" className="w-16 hover:scale-110 transition" />
          <img data-aos="zoom-in" data-aos-delay="800" src="./public/java.png" alt="Java" className="w-16 hover:scale-110 transition" />
          <img data-aos="zoom-in" data-aos-delay="900" src="./public/github.png" alt="GitHub" className="w-16 hover:scale-110 transition" />
          <img data-aos="zoom-in" data-aos-delay="1000" src="./public/figma.png" alt="Figma" className="w-16 hover:scale-110 transition" />
          <img data-aos="zoom-in" data-aos-delay="1100" src="./public/adobexd.png" alt="Adobe XD" className="w-16 hover:scale-110 transition" />
          <img data-aos="zoom-in" data-aos-delay="1200" src="./public/excel.png" alt="Excel" className="w-16 hover:scale-110 transition" />
        </div>
      </div>
    </section>
  );
}
