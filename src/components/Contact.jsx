import React, { useEffect } from "react";
import { MdEmail } from "react-icons/md";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Contact() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <section id="contact" className="py-24 bg-[#17153B] px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 data-aos="fade-up" className="text-3xl text-stone-200 md:text-4xl font-bold mb-4">
          Contact
        </h2>
        <p data-aos="fade-up" data-aos-delay="100" className="text-gray-200 mb-12">
          If my profile interests you, I would be delighted to discuss it with you.
        </p>

        <div data-aos="fade-up" data-aos-delay="200" className="bg-white p-10 rounded-xl shadow-lg inline-block">
          <p className="text-gray-700 mb-8">
          I am currently looking for an{" "}
            <span className="font-semibold">internship in computer science</span>.
            Please feel free to contact me:
          </p>

          <div className="flex items-center flex-col gap-6 text-lg text-left">
            <a
              href="mailto:andrimira65@gmail.com"
              className="flex items-center gap-4 hover:text-blue-500 transition"
            >
              <MdEmail className="text-2xl text-blue-500" />
              andrimira65@gmail.com
            </a>

            <a
              href="https://www.linkedin.com/in/mirana-voninirina"
              target="_blank"
              className="flex items-center gap-4 hover:text-blue-500 transition"
            >
              <FaLinkedin className="text-2xl text-blue-500" />
              ANDRINIAINA Voninirina Mirana
            </a>

            <a
              href="https://github.com/Andrimirana"
              target="_blank"
              className="flex items-center gap-4 hover:text-blue-500 transition"
            >
              <FaGithub className="text-2xl text-blue-500" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
