import { motion } from "framer-motion";
import { Github, ArrowRight, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "TravelNest (Airbnb Clone)",
    description:
      "A full-stack web application enabling users to create, edit, and delete property listings. Implemented authentication & authorization with secure CRUD operations. Deployed on Render.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    liveUrl: "https://travelnest-k5yi.onrender.com/listings",
    githubUrl: "https://github.com/Shamli-Singh-Yadav/travelnest",
    videoUrl: "/videos/travelnest.mp4",
    featured: true,
  },
  {
    title: "Simon Says Game",
    description:
      "Built an interactive Simon Says memory game using JavaScript, implementing game logic, event handling, and user interaction.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://shamli-singh-yadav.github.io/simon_say_game/",
    githubUrl: "https://github.com/Shamli-Singh-Yadav/simon_say_game",
    videoUrl: "/videos/simon_say_game.mp4",
    featured: true,
  },
  {
    title: "Weather Info Application",
    description:
      "A weather application using React and API integration to display real-time weather information for searched cities with error handling and dynamic data rendering.",
    tags: ["React.js", "REST API"],
    liveUrl: "https://weather-info-y96t.onrender.com/",
    githubUrl: "https://github.com/Shamli-Singh-Yadav/Weather_info",
    videoUrl: "/videos/weather_info_app.mp4",
    featured: false,
  },
  {
    title: "The Giver's Spot",
    description:
      "A community-driven web application using Appwrite, enabling users to exchange items freely. Implemented authentication and data management features.",
    tags: ["Appwrite", "JavaScript"],
    liveUrl: "https://the-givers-spot.appwrite.network/",
    githubUrl: "https://github.com/Shamli-Singh-Yadav/The-Givers-Spot",
    videoUrl: "/videos/the_givers_spot.mp4",
    featured: false,
  },
  {
    title: "Spotify Clone",
    description:
      "A responsive Spotify website clone focusing on layout, UI design, and responsiveness. Recreated key visual components emphasizing modern design principles.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://shamli-singh-yadav.github.io/spotify-clone/",
    githubUrl: "https://github.com/Shamli-Singh-Yadav/spotify-clone",
    videoUrl: "/videos/spotify_clone.mp4",
    featured: false,
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-card">
      <div className="container">
        <div className="flex items-center justify-between mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-wide text-card-foreground">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="text-muted-foreground text-sm mt-2">
              Some of my recent work and side projects
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group rounded-2xl overflow-hidden border border-border/30 bg-muted/30 hover:shadow-xl transition-all ${
                project.featured ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              {/* Video / Preview area */}
              <div className="aspect-video bg-muted/50 overflow-hidden relative">
                {project.videoUrl ? (
                  <video
                    src={project.videoUrl}
                    className="w-full h-full object-cover"
                    muted
                    loop
                    playsInline
                    preload="none"
                    onMouseOver={(e) => (e.target as HTMLVideoElement).play()}
                    onMouseOut={(e) => (e.target as HTMLVideoElement).pause()}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/10">
                    <span className="text-muted-foreground text-sm">
                      Hover for preview
                    </span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold mb-2 text-card-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-xs mb-3 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-primary/10 text-xs text-primary font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-primary hover:underline flex items-center gap-1 font-semibold"
                    >
                      <ExternalLink size={12} /> Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-muted-foreground hover:text-card-foreground flex items-center gap-1"
                    >
                      <Github size={12} /> Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
