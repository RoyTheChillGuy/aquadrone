import { motion } from "framer-motion";
import { MessageCircle, FileText } from "lucide-react";

const CTASection = () => (
  <section className="py-24 relative">
    <div className="absolute inset-0 topo-pattern opacity-20" />
    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-strong rounded-2xl p-8 sm:p-12 lg:p-16 text-center max-w-3xl mx-auto glow-cyan"
      >
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
          Bangun Sistem Monitoring Kualitas Air yang{" "}
          <span className="gradient-text-cyan">Lebih Modern</span> Bersama Kami
        </h2>
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
          Konsultasikan kebutuhan proyek Anda sekarang dan dapatkan solusi terbaik untuk monitoring kualitas air.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/6289516571179"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-primary-foreground font-bold text-sm glow-cyan hover:opacity-90 transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            Konsultasi via WhatsApp
          </a>
          <a
            href="https://wa.me/6289516571179?text=Halo%2C%20saya%20ingin%20meminta%20penawaran%20untuk%20sistem%20Water%20Quality%20Checker%20Drone"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-secondary text-secondary font-bold text-sm hover:bg-secondary/10 transition-all"
          >
            <FileText className="w-4 h-4" />
            Minta Penawaran
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
