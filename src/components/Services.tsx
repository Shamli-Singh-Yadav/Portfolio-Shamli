import { motion } from "framer-motion";
import { Layout, Smartphone, Figma, Code2, Rocket, Palette } from "lucide-react";

const services = [
  { icon: Code2, title: "Frontend Web Development", desc: "Building modern, performant web applications with React and JavaScript." },
  { icon: Smartphone, title: "Responsive Website Design", desc: "Pixel-perfect layouts that look great on every screen size." },
  { icon: Layout, title: "UI Implementation with React", desc: "Translating designs into clean, functional React components." },
  { icon: Rocket, title: "Landing Page Development", desc: "Creating engaging landing pages that convert visitors into users." },
  { icon: Palette, title: "Logo Design & Visual Branding", desc: "Crafting unique logos and visual identities using Figma and Canva." },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-3">Services</p>
          <h2 className="font-display text-4xl font-bold text-foreground">
            What I Can <span className="text-primary">Help With</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group border border-border/30 card-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-display font-semibold mb-2 text-card-foreground">{service.title}</h3>
              <p className="text-muted-foreground text-sm">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
