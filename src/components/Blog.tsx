import { motion } from "framer-motion";
import { BookOpen, ArrowRight } from "lucide-react";
import decoCoding from "@/assets/deco-coding.png";
import decoQuill from "@/assets/deco-quill.png";
import decoDragonSleeping from "@/assets/deco-dragon-sleeping.jpg";
import decoFox from "@/assets/deco-fox.jpg";

const Blog = () => {
  return (
    <section id="blog" className="py-24 bg-card relative overflow-hidden">
      <img
        src={decoCoding}
        alt=""
        className="absolute top-6 right-6 w-40 opacity-[0.35] pointer-events-none select-none dark:invert"
      />
      <img
        src={decoQuill}
        alt=""
        className="absolute bottom-10 left-6 w-32 opacity-[0.35] pointer-events-none select-none rotate-12 dark:invert"
      />
      <img
        src={decoDragonSleeping}
        alt=""
        className="absolute top-1/2 right-1/4 w-36 opacity-[0.30] pointer-events-none select-none -translate-y-1/2 dark:invert"
      />
      <img
        src={decoFox}
        alt=""
        className="absolute bottom-8 right-8 w-28 opacity-[0.30] pointer-events-none select-none rotate-[-10deg] dark:invert"
      />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-3">
            <BookOpen className="inline mr-2" size={16} />
            My Blog
          </p>
          <h2 className="font-display text-4xl font-bold text-card-foreground">
            Read My <span className="text-primary">Writing</span>
          </h2>
          <p className="text-muted-foreground text-sm mt-3 max-w-md mx-auto">
            Thoughts on web development, coding journeys, and things I learn along the way.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-lg mx-auto text-center"
        >
          <a
            href="https://medium.com/@soul-of-myheart"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors shadow-lg"
          >
            Read my writing on Medium <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
