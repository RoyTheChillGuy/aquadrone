import { motion } from "framer-motion";
import { Radio, Wifi, LayoutDashboard, Leaf } from "lucide-react";
import heroDrone from "@/assets/hero-drone.jpg";

const badges = [
  { icon: Radio, label: "Real-time Monitoring" },
  { icon: Wifi, label: "IoT Ready" },
  { icon: LayoutDashboard, label: "Custom Dashboard" },
  { icon: Leaf, label: "Smart Environmental Solution" },
];

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
    {/* Background */}
    <div className="absolute inset-0 topo-pattern opacity-30" />
    <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />

    <div className="container mx-auto px-4 relative z-10">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex flex-wrap gap-2 mb-6">
            {badges.map((b) => (
              <span key={b.label} className="glass inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-primary">
                <b.icon className="w-3.5 h-3.5" />
                {b.label}
              </span>
            ))}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
            <span className="gradient-text-cyan">Water Quality Checker Drone</span>{" "}
            <span className="text-foreground">untuk Monitoring Air yang Lebih Cepat, Cerdas, dan Presisi</span>
          </h1>

          <p className="text-muted-foreground text-base lg:text-lg leading-relaxed mb-8 max-w-xl">
            Kami menyediakan jasa pembuatan drone pemantau kualitas air dengan sistem sensor, dashboard visual, dan analitik real-time untuk mendukung kebutuhan industri, riset, lingkungan, dan operasional lapangan.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://wa.me/6289516571179"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-lg bg-primary text-primary-foreground font-bold text-sm glow-cyan hover:opacity-90 transition-all"
            >
              Konsultasi Sekarang
            </a>
            <a
              href="#dashboard"
              className="px-7 py-3.5 rounded-lg border border-secondary text-secondary font-bold text-sm hover:bg-secondary/10 transition-all"
            >
              Lihat Demo Dashboard
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden glow-cyan">
            <img src={heroDrone} alt="Drone monitoring kualitas air" className="w-full h-auto rounded-2xl" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default HeroSection;
