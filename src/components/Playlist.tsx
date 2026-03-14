import { motion } from "framer-motion";
import { Headphones } from "lucide-react";
import decoDragonMusic from "@/assets/deco-dragon-music.png";
import decoStars from "@/assets/deco-stars.png";
import decoHeadphones from "@/assets/deco-headphones.png";

const Playlist = () => {
  return (
    <section id="playlist" className="py-24 bg-background relative overflow-hidden">
      <img
        src={decoDragonMusic}
        alt=""
        className="absolute top-8 left-6 w-40 opacity-[0.35] pointer-events-none select-none -rotate-6 dark:invert"
      />
      <img
        src={decoStars}
        alt=""
        className="absolute top-12 right-8 w-28 opacity-[0.35] pointer-events-none select-none dark:invert"
      />
      <img
        src={decoHeadphones}
        alt=""
        className="absolute bottom-10 right-12 w-36 opacity-[0.35] pointer-events-none select-none rotate-12 dark:invert"
      />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-primary text-sm font-semibold uppercase tracking-wide mb-3">
            <Headphones className="inline mr-2" size={16} />
            Favorite Playlist
          </p>
          <h2 className="font-display text-4xl font-bold text-foreground">
            Music I Listen To <span className="text-primary">While Coding</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="rounded-2xl overflow-hidden shadow-xl border border-border/30">
            <iframe
              src="https://open.spotify.com/embed/playlist/0G0gy15qoK4xBgqxMp2zhw?utm_source=generator&theme=0"
              width="100%"
              height="352"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              className="w-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Playlist;
