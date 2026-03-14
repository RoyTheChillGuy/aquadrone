import { motion } from "framer-motion";
import { Settings, MessageSquare, Monitor, Smile, GraduationCap, HeadphonesIcon } from "lucide-react";

const points = [
  { icon: Settings, text: "Sistem bisa custom sesuai kebutuhan" },
  { icon: MessageSquare, text: "Konsultasi teknis sebelum pengerjaan" },
  { icon: Monitor, text: "Tampilan dashboard profesional" },
  { icon: Smile, text: "Fokus pada fungsi dan kemudahan penggunaan" },
  { icon: GraduationCap, text: "Cocok untuk tugas akhir, riset, prototype, atau implementasi proyek" },
  { icon: HeadphonesIcon, text: "Support pengembangan lebih lanjut" },
];

const WhyUsSection = () => (
  <section className="py-24 relative">
    <div className="absolute inset-0 topo-pattern opacity-20" />
    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="font-display text-xs tracking-[0.3em] text-secondary uppercase mb-3 block">Kenapa Kami</span>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold">
          Kenapa Memilih <span className="gradient-text-purple">Kami?</span>
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {points.map((p, i) => (
          <motion.div
            key={p.text}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-xl p-5 flex items-start gap-3 hover:border-secondary/30 transition-colors"
          >
            <p.icon className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
            <span className="text-sm">{p.text}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyUsSection;
