import { motion } from "framer-motion";
import { Waves, Fish, Factory, GraduationCap, Building2, Database, Droplets } from "lucide-react";

const cases = [
  { icon: Waves, title: "Kualitas Air Sungai", desc: "Pemantauan rutin kondisi sungai untuk kebutuhan lingkungan" },
  { icon: Fish, title: "Kolam Budidaya & Tambak", desc: "Monitoring kualitas air untuk budidaya perikanan" },
  { icon: Factory, title: "Limbah Cair Industri", desc: "Pengawasan limbah cair sesuai standar baku mutu" },
  { icon: GraduationCap, title: "Riset & Laboratorium", desc: "Pendukung penelitian kampus dan laboratorium lingkungan" },
  { icon: Building2, title: "Proyek Pemerintah", desc: "Pemantauan lingkungan untuk proyek pemerintah daerah" },
  { icon: Database, title: "Reservoir & Waduk", desc: "Monitoring kualitas air waduk dan sumber air baku" },
  { icon: Droplets, title: "Smart Aquaculture", desc: "Akuakultur cerdas berbasis IoT dan data real-time" },
];

const UseCasesSection = () => (
  <section className="py-24 relative">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="font-display text-xs tracking-[0.3em] text-primary uppercase mb-3 block">Use Case</span>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
          Bidang <span className="gradient-text-cyan">Penggunaan</span>
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-5xl mx-auto">
        {cases.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="glass rounded-xl p-5 hover:border-primary/30 transition-colors group"
          >
            <c.icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
            <h3 className="font-semibold text-sm mb-1">{c.title}</h3>
            <p className="text-xs text-muted-foreground">{c.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default UseCasesSection;
