"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { PROJECTS, PERSONAL } from "../../lib/constants";

const FILTERS = ["All", "Next.js", "React", "Tailwind"];

const GRADIENTS = [
  "linear-gradient(to bottom right, rgba(0, 255, 204, 0.22), rgba(8, 8, 8, 0))",
  "linear-gradient(to bottom right, rgba(123, 97, 255, 0.22), rgba(8, 8, 8, 0))",
  "linear-gradient(to bottom right, rgba(29, 191, 115, 0.22), rgba(8, 8, 8, 0))",
  "linear-gradient(to bottom right, rgba(247, 223, 30, 0.22), rgba(8, 8, 8, 0))",
  "linear-gradient(to bottom right, rgba(97, 218, 251, 0.22), rgba(8, 8, 8, 0))",
  "linear-gradient(to bottom right, rgba(240, 80, 50, 0.22), rgba(8, 8, 8, 0))",
];

const ProjectCard = ({ project, index, isFeatured }) => {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) {
      setIsTouch(true);
    }
  }, []);

  const handleMouseMove = (e) => {
    if (isTouch || !cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    const calcX = (y / rect.height) * -10;
    const calcY = (x / rect.width) * 10;
    
    setRotateX(calcX);
    setRotateY(calcY);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (isTouch) return;
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.09 }}
      className={`perspective-1200 w-full h-full ${isFeatured ? "col-span-1 lg:col-span-2" : ""}`}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="card-base preserve-3d h-full w-full overflow-hidden cursor-pointer group flex flex-col"
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: isHovered 
            ? "transform 0.08s linear" 
            : "transform 0.6s ease, border-color 0.3s, box-shadow 0.3s",
        }}
      >
        {/* IMAGE SECTION */}
        <div 
          className="relative shrink-0 overflow-hidden" 
          style={{ height: isFeatured ? "300px" : "210px" }}
        >
          {/* Default Gradient Placeholder */}
          <div 
            className="absolute inset-0 z-0"
            style={{ background: GRADIENTS[index % GRADIENTS.length] }}
          />
          
          {/* Actual Image */}
          {!imgError && (
            <img
              src={project.image}
              alt={project.title}
              onError={() => setImgError(true)}
              className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-500 ease-out group-hover:scale-[1.07]"
            />
          )}

          {/* Image overlay gradient */}
          <div 
            className="absolute bottom-0 w-full h-32 z-[1] pointer-events-none"
            style={{ background: "linear-gradient(to top, var(--surface2), transparent)" }}
          />

          {/* Featured badge */}
          {isFeatured && (
            <div className="absolute top-3 left-3 z-20 bg-primary text-dark text-xs font-bold px-3 py-1 rounded-full shadow-[0_0_15px_rgba(0,255,204,0.4)]">
              Featured ✦
            </div>
          )}

          {/* First tag floating on image */}
          {project.tags && project.tags.length > 0 && (
            <div className={`absolute top-3 z-[2] ${isFeatured ? "left-[116px]" : "left-3"}`}>
              <span className="tag-chip text-xs">
                {project.tags[0]}
              </span>
            </div>
          )}
        </div>

        {/* CONTENT */}
        <div className="p-[20px] flex flex-col flex-1 relative z-10 bg-surface2">
          
          {/* TITLE ROW */}
          <div className="flex justify-between items-start">
            <h3 className="font-heading text-lg text-white font-semibold leading-[1.2]">
              {project.title}
            </h3>
            <span className="text-xs text-textSub font-mono">
              0{index + 1}
            </span>
          </div>

          {/* DESCRIPTION */}
          <p className="text-textSub text-sm leading-[1.7] line-clamp-2 mt-[8px]">
            {project.desc}
          </p>

          {/* ALL TAGS */}
          <div className="mt-[14px] flex flex-wrap gap-[6px]">
            {project.tags.map((tag) => (
              <span key={tag} className="tag-chip">
                {tag}
              </span>
            ))}
          </div>

          {/* FOOTER */}
          <div className="mt-auto pt-[16px] border-t border-white/[0.05] flex justify-between items-center relative z-20">
            <a 
              href={project.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-[6px] text-textSub hover:text-textMain transition-colors"
              onClick={(e) => e.stopPropagation()}
            >
              <FiGithub size={15} />
              <span className="text-xs font-medium">Code</span>
            </a>
            
            <a 
              href={project.live} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-[6px] bg-primary/[0.08] border border-primary/[0.2] text-primary px-[14px] py-[6px] rounded-full text-xs font-medium transition-colors hover:bg-primary/[0.15]"
              onClick={(e) => e.stopPropagation()}
            >
              <FiExternalLink size={15} />
              Live
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = PROJECTS.filter((project) => 
    activeFilter === "All" ? true : project.tags.includes(activeFilter)
  );

  return (
    <section id="projects" className="section-padding container">
      {/* SECTION HEADER */}
      <div className="section-header">
        <span className="section-label">SELECTED WORK</span>
        <h2>
          My <span className="gradient-text">Projects</span>
        </h2>
        <p>Handcrafted with Next.js, React, and Tailwind CSS</p>
      </div>

      {/* FILTER BAR */}
      <div className="flex justify-center mb-12 w-full max-w-full overflow-hidden px-4 md:px-0">
        <div className="flex md:inline-flex items-center bg-surface2 border border-white/[0.07] rounded-full p-[5px] gap-[4px] overflow-x-auto flex-nowrap hide-scrollbar w-full md:w-auto">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm shrink-0 transition-all duration-250 ${
                activeFilter === filter
                  ? "bg-primary text-dark font-semibold shadow-[0_0_20px_rgba(0,255,204,0.25)]"
                  : "bg-transparent text-textSub hover:text-textMain"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* BENTO GRID */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[20px]"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
             <ProjectCard 
               key={project.title} 
               project={project} 
               index={idx} 
               isFeatured={filteredProjects.length > 2 && activeFilter === "All" ? project.featured : false} 
             />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* BOTTOM */}
      <div className="mt-[64px] flex flex-col items-center">
        <div className="flex gap-4 justify-center">
          <a
            href={PERSONAL.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex items-center"
          >
            <FiGithub className="mr-2" /> All Projects on GitHub
          </a>
        </div>
        <div className="text-xs text-textSub mt-3 text-center">
          ✦ Updated regularly with new work
        </div>
      </div>
    </section>
  );
}
