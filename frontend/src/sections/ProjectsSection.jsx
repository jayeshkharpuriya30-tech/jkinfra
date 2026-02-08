import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { MapPin, Building2, X, Maximize2 } from "lucide-react";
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
    <section id="projects" data-testid="projects-section" className="py-24 md:py-32 bg-[#0A2647] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 justify-center mb-6">
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
            <span className="text-[#D4AF37] font-semibold tracking-[0.3em] uppercase text-sm">
              Our Portfolio
            </span>
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
          </div>
          
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white uppercase tracking-tight mb-10"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Featured <span className="text-[#D4AF37]">Projects</span>
          </h2>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                data-testid={`filter-btn-${f.toLowerCase()}`}
                className={`px-8 py-3 font-semibold uppercase tracking-widest text-sm transition-all duration-300 ${
                  filter === f 
                    ? "bg-[#D4AF37] text-[#0A2647]" 
                    : "bg-white/5 text-white/70 border border-white/10 hover:border-[#D4AF37] hover:text-[#D4AF37]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative overflow-hidden cursor-pointer bg-[#0d3259]"
                onClick={() => setSelectedProject(project)}
                data-testid={`project-card-${project.id}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2647] via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                  
                  <div className="absolute top-4 left-4 bg-[#D4AF37] px-3 py-1">
                    <span className="text-[#0A2647] text-xs font-bold uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                  
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="text-white" size={18} />
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 
                      className="text-white text-xl font-bold uppercase"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                    >
                      {project.name}
                    </h3>
                    <p className="text-white/60 text-sm flex items-center gap-1 mt-1">
                      <MapPin size={14} />
                      {project.location}
                    </p>
                    <p className="text-[#D4AF37] text-sm mt-2">{project.specs}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-5xl p-0 overflow-hidden rounded-none border-0 bg-[#0A2647]" data-testid="project-lightbox">
          <DialogTitle className="sr-only">
            {selectedProject?.name || "Project Details"}
          </DialogTitle>
          {selectedProject && (
            <div className="relative">
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X className="text-white" size={20} />
              </button>
              
              <div className="grid grid-cols-1 md:grid-cols-2">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="w-full h-64 md:h-full object-cover"
                />
                <div className="p-10 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 mb-4">
                    <div className="w-8 h-[2px] bg-[#D4AF37]" />
                    <span className="text-[#D4AF37] text-xs uppercase tracking-widest font-semibold">
                      {selectedProject.category}
                    </span>
                  </div>
                  <h3 
                    className="text-4xl font-bold text-white uppercase mb-6"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    {selectedProject.name}
                  </h3>
                  <div className="space-y-4 mb-8">
                    <p className="flex items-center text-white/70">
                      <MapPin className="mr-3 text-[#D4AF37]" size={20} />
                      {selectedProject.location}
                    </p>
                    <p className="flex items-center text-white/70">
                      <Building2 className="mr-3 text-[#D4AF37]" size={20} />
                      {selectedProject.specs}
                    </p>
                  </div>
                  <Button
                    onClick={() => setSelectedProject(null)}
                    className="bg-[#D4AF37] text-[#0A2647] hover:bg-[#e5c23a] rounded-none uppercase tracking-widest font-bold w-fit px-8 py-6"
                  >
                    Close
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
