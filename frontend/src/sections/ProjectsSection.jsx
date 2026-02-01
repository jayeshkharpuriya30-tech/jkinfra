import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { MapPin, Building2 } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { PROJECTS } from "@/data/constants";

export const ProjectsSection = () => {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const filters = ["All", "Residential", "Commercial"];
  
  const filteredProjects = filter === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="projects" data-testid="projects-section" className="py-20 md:py-32 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#F4D03F] font-semibold tracking-[0.3em] uppercase text-sm mb-4">
            Our Portfolio
          </p>
          <h2 
            className="text-4xl md:text-5xl font-bold text-[#0A2647] uppercase tracking-tight mb-8"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Featured Projects
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                data-testid={`filter-btn-${f.toLowerCase()}`}
                className={`px-6 py-2 font-semibold uppercase tracking-wider text-sm transition-colors relative ${
                  filter === f 
                    ? "text-[#0A2647]" 
                    : "text-gray-500 hover:text-[#0A2647]"
                }`}
              >
                {f}
                {filter === f && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F4D03F]" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden aspect-[4/3] cursor-pointer"
                onClick={() => setSelectedProject(project)}
                data-testid={`project-card-${project.id}`}
              >
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2647]/95 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[#F4D03F] text-xs uppercase tracking-wider mb-1">
                    {project.category}
                  </span>
                  <h3 className="text-white text-xl font-bold" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>{project.name}</h3>
                  <p className="text-white/70 text-sm">{project.location}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden rounded-none" data-testid="project-lightbox">
          <DialogTitle className="sr-only">
            {selectedProject?.name || "Project Details"}
          </DialogTitle>
          {selectedProject && (
            <div className="grid grid-cols-1 md:grid-cols-2">
              <img
                src={selectedProject.image}
                alt={selectedProject.name}
                className="w-full h-64 md:h-full object-cover"
              />
              <div className="p-8 bg-white">
                <span className="text-[#F4D03F] text-xs uppercase tracking-wider font-semibold">
                  {selectedProject.category}
                </span>
                <h3 
                  className="text-3xl font-bold text-[#0A2647] uppercase mt-2 mb-4"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                >
                  {selectedProject.name}
                </h3>
                <div className="space-y-3 text-gray-600">
                  <p className="flex items-center">
                    <MapPin className="mr-2 text-[#F4D03F]" size={18} />
                    {selectedProject.location}
                  </p>
                  <p className="flex items-center">
                    <Building2 className="mr-2 text-[#F4D03F]" size={18} />
                    {selectedProject.specs}
                  </p>
                </div>
                <Button
                  onClick={() => setSelectedProject(null)}
                  className="mt-8 bg-[#0A2647] text-white hover:bg-[#0A2647]/90 rounded-none uppercase tracking-widest font-bold"
                >
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
