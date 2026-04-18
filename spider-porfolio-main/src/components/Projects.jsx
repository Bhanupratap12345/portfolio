import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import imgSpiderman from '../assets/spiderman/20260407_055437.png';
import imgMan from '../assets/man/mai.jpeg';
import imgWhite from '../assets/spiderman/white.jpg';

gsap.registerPlugin(ScrollTrigger);

const MISSIONS = [
  {
    id: '01',
    name: 'AI Automation Workflows',
    description: 'Built automation workflows using n8n to reduce manual work and improve business efficiency.',
    tech: ['n8n', 'AI Agents', 'Automation', 'APIs'],
    image: imgSpiderman,
    blend: 'mix-blend-luminosity brightness-75',
  },
  {
    id: '02',
    name: 'Data Analytics Dashboard',
    description: 'Created interactive dashboards using Tableau and Excel to analyze datasets and extract insights.',
    tech: ['Tableau', 'Excel', 'Data Analysis'],
    image: imgMan,
    blend: 'mix-blend-luminosity grayscale',
  },
  {
    id: '03',
    name: 'Cyber Security Analysis',
    description: 'Performed log analysis and identified suspicious activity using basic cybersecurity techniques.',
    tech: ['Cyber Security', 'Log Analysis'],
    image: imgWhite,
    blend: 'mix-blend-normal opacity-80',
  }
];

const ProjectCard = ({ project, setActiveProject }) => {
  const cardRef = useRef(null);
  const glowRef = useRef(null);
  const imageRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(cardRef.current, {
      rotateY: x * 15,
      rotateX: -y * 15,
      transformPerspective: 1000,
      duration: 0.4
    });

    gsap.to(glowRef.current, {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      opacity: 1,
      duration: 0.2
    });

    gsap.to(imageRef.current, {
      x: -x * 20,
      y: -y * 20,
      scale: 1.1,
      duration: 0.4
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, { rotateY: 0, rotateX: 0, duration: 0.6 });
    gsap.to(glowRef.current, { opacity: 0, duration: 0.4 });
    gsap.to(imageRef.current, { x: 0, y: 0, scale: 1, duration: 0.6 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="project-card relative w-full h-[450px] rounded-xl overflow-hidden cursor-pointer group bg-black border border-white/10"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <img
          ref={imageRef}
          src={project.image}
          alt={project.name}
          className={`w-full h-full object-cover ${project.blend}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
      </div>

      {/* Glow */}
      <div
        ref={glowRef}
        className="absolute w-64 h-64 bg-red-500/10 blur-[80px] opacity-0"
      />

      {/* Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end text-white z-10">

        <h3 className="text-2xl font-bold mb-2">{project.name}</h3>

        <p className="text-gray-400 text-sm mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (
            <span key={t} className="text-xs border px-2 py-1 rounded">
              {t}
            </span>
          ))}
        </div>

        {/* BUTTON */}
        <button
          onClick={() => setActiveProject(project)}
          className="text-sm uppercase tracking-wider text-white hover:text-red-400"
        >
          Access Record →
        </button>

      </div>
    </div>
  );
};

export default function Projects() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current.children, {
        opacity: 0,
        y: 50,
        stagger: 0.2
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="bg-black text-white py-20 px-10">

      {/* Header */}
      <div ref={headerRef} className="mb-16">
        <h2 className="text-4xl font-bold">
          Declassified Missions
        </h2>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {MISSIONS.map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            setActiveProject={setActiveProject}
          />
        ))}
      </div>

      {/* MODAL */}
      {activeProject && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
          <div className="bg-[#111] p-6 rounded-xl max-w-md w-full relative">

            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-3 right-3 text-white"
            >
              ✕
            </button>

            <h2 className="text-xl font-bold mb-3">
              {activeProject.name}
            </h2>

            <p className="text-green-400 mb-2">
              &gt; ACCESS GRANTED
            </p>

            <p className="text-gray-300 mb-4">
              {activeProject.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {activeProject.tech.map((t) => (
                <span key={t} className="text-xs border px-2 py-1 rounded">
                  {t}
                </span>
              ))}
            </div>

          </div>
        </div>
      )}

    </section>
  );
}