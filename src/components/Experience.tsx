import { motion } from "framer-motion";
import { Briefcase, GraduationCap, GitBranch } from "lucide-react";

const experiences = [
  {
    title: "Digital Literacy Teacher",
    company: "Gyansetu, Study Hall Educational Foundation",
    period: "Oct 2024 - Present",
    points: [
      "Delivered digital literacy training to 18 students covering MS Word, Excel, PowerPoint, and Gmail.",
      "Conducted structured hands-on sessions to improve practical computer proficiency.",
    ],
  },
  {
    title: "Web Developer (Internship)",
    company: "VaultofCodes",
    period: "Aug 2025 - Sep 2025",
    points: [
      "Hands-on experience in front-end web development using HTML5, CSS3, and JavaScript.",
      "Created responsive layouts and interactive features using modern UI techniques.",
      "Applied best practices in clean code, UI consistency, and detail-oriented testing.",
    ],
  },
  {
    title: "Web Developer (Internship)",
    company: "Codsoft",
    period: "Oct 2024 - Nov 2024",
    points: [
      "Built responsive and interactive web projects including a landing page, stopwatch, and tic tac toe game.",
      "Applied JavaScript logic, DOM manipulation, and responsive design principles.",
    ],
  },
  {
    title: "Content Writer",
    company: "ENLIT Club, University of Lucknow",
    period: "Aug 2023 - Feb 2025",
    points: [
      "Created engaging book summaries and promotional content.",
      "Enhanced audience engagement through structured and concise writing.",
    ],
  },
];

const openSource = [
  {
    title: "Winter of Code Social 2025",
    period: "1 Nov - 31 Jan 2026",
    points: [
      "Contributed to production-level repositories following Git branching strategies and pull request workflows.",
      "Improved UI components and refactored code for better maintainability.",
    ],
  },
  {
    title: "Hacktoberfest 2025",
    period: "Oct 2025",
    points: [
      "Participated in global open-source contributions, improved debugging workflows with Git.",
      "Applied algorithms and data structures to optimize code submissions.",
    ],
  },
  {
    title: "GirlScript Summer of Code (GSSoC 2025)",
    period: "Aug 2025 - Sep 2025",
    points: [
      "Contributed to open-source web projects using HTML, CSS, and JavaScript.",
      "Enhanced UI design, resolved issues, and collaborated with mentors through GitHub pull requests.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-background">
      <div className="container">
        {/* Experience */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-10">
            <Briefcase className="text-primary" size={24} />
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-wide text-foreground">
              Work <span className="text-primary">Experience</span>
            </h2>
          </div>

          <div className="relative pl-8 border-l-2 border-primary/30 space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.title + exp.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                {/* Dot */}
                <div className="absolute -left-[calc(2rem+5px)] top-1 w-3 h-3 rounded-full bg-primary border-2 border-background" />

                <div className="bg-card rounded-xl p-5 border border-border/30 hover:shadow-lg transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="font-display text-lg font-semibold text-card-foreground">
                      {exp.title}
                    </h3>
                    <span className="text-xs text-primary font-medium bg-primary/10 px-3 py-1 rounded-full mt-1 sm:mt-0 w-fit">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium mb-3">
                    {exp.company}
                  </p>
                  <ul className="space-y-1.5">
                    {exp.points.map((point, j) => (
                      <li key={j} className="text-xs text-muted-foreground leading-relaxed flex gap-2">
                        <span className="text-primary mt-0.5">•</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Open Source */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-10">
            <GitBranch className="text-primary" size={24} />
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-wide text-foreground">
              Open Source <span className="text-primary">Contributions</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {openSource.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-card rounded-xl p-5 border border-border/30 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-display text-sm font-semibold text-card-foreground leading-tight">
                    {item.title}
                  </h3>
                </div>
                <span className="text-xs text-primary font-medium bg-primary/10 px-2.5 py-0.5 rounded-full">
                  {item.period}
                </span>
                <ul className="mt-3 space-y-1.5">
                  {item.points.map((point, j) => (
                    <li key={j} className="text-xs text-muted-foreground leading-relaxed flex gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
