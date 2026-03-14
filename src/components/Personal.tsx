import { motion } from "framer-motion";
import { BookOpenText, PenLine, CookingPot, Leaf, Pencil, Gamepad2, Film, Globe, LinkIcon } from "lucide-react";
import decoDragonReading from "@/assets/deco-dragon-reading.png";
import decoDragonCooking from "@/assets/deco-dragon-cooking.png";
import decoLeaves from "@/assets/deco-leaves.png";
import decoQuill from "@/assets/deco-quill.png";
import decoFox from "@/assets/deco-fox.jpg";
import decoDragonSleeping from "@/assets/deco-dragon-sleeping.jpg";
import decoDragonChess from "@/assets/deco-dragon-chess.png";
import decoDragonSketch from "@/assets/deco-dragon-sketch.png";
import decoTravel from "@/assets/deco-travel.png";
import decoStars from "@/assets/deco-stars.png";

const hobbies = [
  {
    icon: BookOpenText,
    title: "Reading",
    description:
      'I enjoy reading literature and reflective writing. Some of the authors whose work I\'ve explored include Rabindranath Tagore, Mahadevi Varma, and Ruskin Bond. One book that stayed with me is "The Valley of Wolves", which remains a personal favorite.',
  },
  {
    icon: PenLine,
    title: "Writing",
    description:
      "Writing is something I turn to often. I like creating mini stories, short poems, and shayari — usually capturing small moments, quiet thoughts, or emotions that appear in everyday life.",
  },
  {
    icon: CookingPot,
    title: "Cooking",
    description:
      "I enjoy cooking occasionally — especially when I'm in an experiment mood. Instead of quick fixes like instant noodles, I prefer trying something fresh, simple, healthy, and flavorful, just to see what I can create.",
  },
  {
    icon: Pencil,
    title: "Sketching",
    description:
      "I also enjoy making pencil sketches. While I am still learning and not a professional artist, I find sketching a peaceful and creative way to express myself.",
  },
  {
    icon: Gamepad2,
    title: "Games & Activities",
    description:
      "In my free time, I enjoy playing board and indoor games such as chess, badminton, and carrom. These activities help me relax and also keep my mind active.",
  },
  {
    icon: Film,
    title: "Movies & Anime",
    description:
      "I enjoy watching movies, anime, and shows. I appreciate good storytelling and creative worlds that inspire imagination.",
  },
  {
    icon: Globe,
    title: "Travel Aspirations",
    description:
      "I have a strong interest in traveling and exploring new places. Although I haven't had many opportunities to travel yet, it is something I look forward to experiencing in the future.",
  },
  {
    icon: LinkIcon,
    title: "Web3 & DeFi Exploration",
    description:
      "I have explored the basics of Web3 and decentralized finance through the SheFi learning community. It introduced me to concepts like decentralized ecosystems, blockchain-based finance, and the evolving world of Web3.",
  },
];

const Personal = () => {
  return (
    <section id="personal" className="py-24 bg-card relative overflow-hidden">
      {/* Decorative illustrations - bigger and more visible */}
      <img src={decoDragonSleeping} alt="" loading="lazy" className="absolute top-8 right-6 w-44 opacity-[0.35] pointer-events-none select-none dark:invert" />
      <img src={decoFox} alt="" loading="lazy" className="absolute top-1/4 left-4 w-36 opacity-[0.35] pointer-events-none select-none dark:invert" />
      <img src={decoLeaves} alt="" loading="lazy" className="absolute top-1/2 right-12 w-36 opacity-[0.30] pointer-events-none select-none -translate-y-1/2 rotate-12 dark:invert" />
      <img src={decoQuill} alt="" loading="lazy" className="absolute bottom-32 right-1/4 w-28 opacity-[0.35] pointer-events-none select-none rotate-[-15deg] dark:invert" />
      <img src={decoDragonCooking} alt="" loading="lazy" className="absolute bottom-8 left-8 w-40 opacity-[0.35] pointer-events-none select-none dark:invert" />
      <img src={decoDragonChess} alt="" loading="lazy" className="absolute bottom-1/3 right-4 w-36 opacity-[0.30] pointer-events-none select-none dark:invert" />
      <img src={decoDragonSketch} alt="" loading="lazy" className="absolute top-2/3 left-1/3 w-32 opacity-[0.30] pointer-events-none select-none rotate-6 dark:invert" />
      <img src={decoTravel} alt="" loading="lazy" className="absolute bottom-12 right-8 w-28 opacity-[0.30] pointer-events-none select-none dark:invert" />
      <img src={decoStars} alt="" loading="lazy" className="absolute top-16 left-1/3 w-24 opacity-[0.35] pointer-events-none select-none dark:invert" />
      <img src={decoDragonReading} alt="" loading="lazy" className="absolute top-1/3 right-1/3 w-32 opacity-[0.30] pointer-events-none select-none rotate-[-8deg] dark:invert" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-3">
            <Leaf className="inline mr-2" size={16} />
            Beyond Code
          </p>
          <h2 className="font-display text-4xl font-bold text-card-foreground">
            What I Do <span className="text-primary">When I'm Not Coding</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {hobbies.map((hobby, i) => (
            <motion.div
              key={hobby.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-muted/40 rounded-2xl p-6 border border-border/30 hover:shadow-xl transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <hobby.icon className="text-primary" size={22} />
              </div>
              <h3 className="font-display text-lg font-semibold mb-3 text-card-foreground">
                {hobby.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {hobby.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Personal;
