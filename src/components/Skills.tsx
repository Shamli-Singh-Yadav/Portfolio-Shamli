import { motion } from "framer-motion";
import {
  Code2, Braces, Atom, Wind, Server, Database, GitBranch,
  Figma, Layout, Globe, Layers, Paintbrush, BookOpen,
  KeyRound, Plug, Smartphone, Rocket, Palette, PenTool
} from "lucide-react";

const skillCategories = [
  {
    emoji: "🧠",
    title: "Core Technologies",
    skills: [
      { name: "JavaScript (ES6+)", icon: Braces },
      { name: "HTML5", icon: Globe },
      { name: "CSS3", icon: Layout },
      { name: "Responsive Web Design", icon: Smartphone },
      { name: "DOM Manipulation", icon: Code2 },
    ],
  },
  {
    emoji: "⚛️",
    title: "Frontend Development",
    skills: [
      { name: "React", icon: Atom },
      { name: "Component-Based Architecture", icon: Layers },
      { name: "Hooks & State Management", icon: Code2 },
      { name: "Interactive Web Interfaces", icon: Globe },
      { name: "Modern UI Development", icon: Layout },
    ],
  },
  {
    emoji: "🎨",
    title: "UI, Styling & Design",
    skills: [
      { name: "Tailwind CSS", icon: Wind },
      { name: "Flexbox & CSS Grid", icon: Layout },
      { name: "CSS Animations", icon: Paintbrush },
      { name: "Responsive UI Design", icon: Smartphone },
      { name: "Logo Design", icon: PenTool },
      { name: "Creative CSS Experiments", icon: Palette },
    ],
  },
  {
    emoji: "🗄",
    title: "Backend & Integration",
    skills: [
      { name: "Appwrite", icon: Database },
      { name: "Authentication Systems", icon: KeyRound },
      { name: "REST APIs", icon: Plug },
      { name: "Database Integration", icon: Database },
    ],
  },
  {
    emoji: "🛠",
    title: "Tools & Technologies",
    skills: [
      { name: "Git & GitHub", icon: GitBranch },
      { name: "VS Code", icon: Code2 },
      { name: "Vercel Deployment", icon: Rocket },
      { name: "Figma", icon: Figma },
      { name: "Canva", icon: Palette },
      { name: "Debugging & Optimization", icon: Server },
    ],
  },
];

const currentlyLearning = [
  "Advanced React Patterns",
  "Backend Architecture",
  "System Design Basics",
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-3">Skills</p>
          <h2 className="font-display text-4xl font-bold text-foreground">
            My <span className="text-primary">Tech Stack</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
              className="bg-card rounded-2xl p-5 border border-border/30 shadow-sm"
            >
              <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-primary mb-4">
                {cat.emoji} {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted/50 text-xs font-medium text-card-foreground border border-border/30 hover:border-primary/50 hover:text-primary transition-colors"
                    >
                      <Icon size={13} /> {skill.name}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Currently Learning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-primary mb-4 text-center">
            📚 Currently Learning
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {currentlyLearning.map((s) => (
              <span
                key={s}
                className="px-3 py-1.5 rounded-full bg-card text-xs text-muted-foreground border border-border/50 hover:text-primary hover:border-primary/50 transition-colors cursor-default shadow-sm"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
