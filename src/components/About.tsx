import { motion } from "framer-motion";
import { Code2, Lightbulb, Target } from "lucide-react";

const About = () => {
  const highlights = [
    { icon: Code2, title: "Frontend Focused", desc: "Building with React, Tailwind & modern JS" },
    { icon: Lightbulb, title: "Creative Thinker", desc: "Designing intuitive user experiences" },
    { icon: Target, title: "Problem Solver", desc: "Practicing DSA & algorithmic thinking" },
  ];

  return (
    <section id="about" className="py-24 bg-card">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-3">About Me</p>
          <h2 className="font-display text-4xl font-bold mb-6 text-card-foreground">
            About <span className="text-primary">Me</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            I am a frontend developer who enjoys building modern web interfaces
            and experimenting with creative UI ideas.
            Along with development, I also explore visual design and logo creation
            using tools like Figma and Canva.
            I enjoy learning new technologies, building personal projects,
            and sharing ideas through writing and blogs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-muted/50 rounded-2xl p-8 text-center hover:shadow-xl transition-all group border border-border/30"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
                <item.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2 text-card-foreground">{item.title}</h3>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
