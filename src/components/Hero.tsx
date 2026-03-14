import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, FileDown, Twitter } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";
import { supabase } from "@/integrations/supabase/client";

const trackResumeDownload = async () => {
  try {
    await supabase.functions.invoke("track-resume-download", {
      body: {
        user_agent: navigator.userAgent,
        referrer: document.referrer || window.location.href,
      },
    });
  } catch (e) {
    console.error("Tracking failed:", e);
  }
};

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "var(--gradient-hero)" }}
    >
      <div className="absolute top-1/2 right-[15%] -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl animate-brush-move pointer-events-none" />

      <div className="container relative z-10 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <p className="text-primary font-semibold tracking-wide text-sm uppercase">
                Frontend Developer & Creative Builder
              </p>
              <span className="px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-semibold border border-primary/30 animate-pulse">
                Open to Remote & On-site
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 text-foreground">
              Hey There,
              <br />
              I'm <span className="text-primary">Shamli</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-lg mb-8 leading-relaxed">
              I enjoy building modern web interfaces, experimenting with UI ideas,
              and turning concepts into interactive web experiences using
              React, modern CSS, and creative design.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-lg"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-xl border-2 border-foreground text-foreground font-semibold hover:bg-foreground hover:text-background transition-colors"
              >
                Contact Me
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackResumeDownload()}
                className="px-6 py-3 rounded-xl border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-colors flex items-center gap-2"
              >
                <FileDown size={18} /> Resume
              </a>
            </div>

            <div className="flex items-center gap-5 text-muted-foreground">
              <a href="https://github.com/Shamli-Singh-Yadav" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Github size={20} /></a>
              <a href="https://www.linkedin.com/in/shamli-singh-yadav-429b9b279/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Linkedin size={20} /></a>
              <a href="https://x.com/SinghYadav13926" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
              <a href="mailto:shamlisinghyadav@gmail.com" className="hover:text-primary transition-colors"><Mail size={20} /></a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute inset-0 -m-6 rounded-[2rem] bg-primary/20 rotate-3 animate-brush-move" />
              <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-[2rem] overflow-hidden border-4 border-card shadow-2xl">
                <img
                  src={profilePhoto}
                  alt="Shamli Singh Yadav - Frontend Developer"
                  className="w-full h-full object-cover"
                  width={384}
                  height={384}
                  fetchPriority="high"
                />
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-foreground/50"
        >
          <ArrowDown size={20} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
