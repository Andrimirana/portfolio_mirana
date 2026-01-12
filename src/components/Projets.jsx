import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const projects = [
  {
    title: "Portfolio",
    description: "Mon portfolio personnel réalisé avec React et Tailwind.",
    tech: ["React", "Tailwind"],
    image: "../public/portfolio.png",
    github: "https://github.com/Andrimirana/portfolio_mirana",
  },
  {
    title: "Gestion de stagiaires",
    description: "Application de gestion de stagiaires avec PHP, MySQL et Bootstrap.",
    tech: ["React"],
    image: "../public/gestionstag.png",
    github: "https://github.com/Andrimirana/gestion_stagiaire",
  },
  {
    title: "Application web d'orientation des bacheliers",
    description: "Application de test de personnalité pour aider les bacheliers à choisir leur filière universitaire avec PHP, MySQL et React.",
    tech: ["React, PHP, MySQL"],
    image: "../public/perfectmetier.jfif",
    github: "https://github.com/Andrimirana/gestion_stagiaire",
  }
];

export default function Projects() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <section id="projets" className="py-30 px-6 max-w-9xl mx-auto bg-[#17153B]">
      <h2 data-aos="fade-up" className="text-3xl font-bold mb-4">
        Mes projets
      </h2>
      <p data-aos="fade-up" data-aos-delay="100" className="text-gray-400 mb-10">
        Quelques projets que j’ai réalisés récemment.
      </p>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <div
            key={index}
            data-aos="fade-up"
            data-aos-delay={index * 100}
            className="bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition"
          >
            <img
              src={project.image}
              alt={project.title}
              className="h-48 w-full object-cover"
            />

            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>

              <p className="text-gray-400 text-sm mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-xs bg-gray-800 px-2 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 text-sm">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    className="text-blue-400 hover:underline"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
