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
    <section id="projects" data-testid="projects-section" className="py-24 md:py-36 bg-[#FAFAFA] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      <div className="absolute top-20 right-20 w-32 h-32 border border-[#D4AF37]/10 rotate-45" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 justify-center mb-6">
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
            <span className="text-[#D4AF37] font-semibold tracking-[0.3em] uppercase text-sm">
              Our Portfolio
            </span>
            <div className="w-12 h-[2px] bg-[#D4AF37]" />
          </div>
          
          <h2 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#0A2647] uppercase tracking-tight mb-10"
            style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
          >
            Featured <span className="text-[#D4AF37]">Projects</span>
          </h2>

          {/* Premium Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                data-testid={`filter-btn-${f.toLowerCase()}`}
                className={`px-8 py-3 font-semibold uppercase tracking-widest text-sm transition-all duration-300 ${
                  filter === f 
                    ? "bg-[#0A2647] text-white shadow-lg" 
                    : "bg-white text-[#0A2647] border border-gray-200 hover:border-[#D4AF37] hover:text-[#D4AF37]"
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
                className="group relative overflow-hidden cursor-pointer bg-white shadow-lg"
                onClick={() => setSelectedProject(project)}
                data-testid={`project-card-${project.id}`}
              >
                {/* Image container */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2647] via-[#0A2647]/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4 bg-[#D4AF37] px-3 py-1">
                    <span className="text-[#0A2647] text-xs font-bold uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                  
                  {/* Expand icon */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <Maximize2 className="text-white" size={18} />
                  </div>
                  
                  {/* Content overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <h3 
                      className="text-white text-xl font-bold uppercase mb-1"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                    >
                      {project.name}
                    </h3>
                    <p className="text-white/70 text-sm flex items-center gap-1">
                      <MapPin size={14} />
                      {project.location}
                    </p>
                  </div>
                </div>
                
                {/* Bottom info bar */}
                <div className="p-4 border-t border-gray-100">
                  <p className="text-gray-600 text-sm">{project.specs}</p>
                </div>
                
                {/* Gold accent line */}
                <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-[#D4AF37] to-[#B8960C] group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Premium Lightbox */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-5xl p-0 overflow-hidden rounded-none border-0" data-testid="project-lightbox">
          <DialogTitle className="sr-only">
            {selectedProject?.name || "Project Details"}
          </DialogTitle>
          {selectedProject && (
            <div className="relative">
              {/* Close button */}
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <X className="text-white" size={20} />
              </button>
              
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="relative h-64 md:h-auto">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0A2647]/30" />
                </div>
                <div className="p-10 bg-[#0A2647] flex flex-col justify-center">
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
                    className="bg-gradient-to-r from-[#D4AF37] to-[#B8960C] text-[#0A2647] hover:from-[#E5C23A] hover:to-[#D4AF37] rounded-none uppercase tracking-widest font-bold w-fit px-8 py-6"
                  >
                    Close Project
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
