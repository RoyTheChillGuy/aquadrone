import { motion } from "framer-motion";
import { Plane, Activity, Send, BarChart3, Eye, Beaker } from "lucide-react";

const items = [
  { icon: Plane, title: "Drone", desc: "Unit drone khusus yang dirancang untuk survei perairan" },
  { icon: Activity, title: "Sensor Kualitas Air", desc: "Sensor presisi untuk membaca parameter air secara akurat" },
  { icon: Send, title: "Pengiriman Data", desc: "Transmisi data dari sensor ke sistem secara real-time" },
  { icon: BarChart3, title: "Dashboard Monitoring", desc: "Tampilan visual data yang informatif dan mudah dipahami" },
  { icon: Eye, title: "Visualisasi Real-time", desc: "Grafik dan indikator langsung yang selalu diperbarui" },
];

const params = ["pH", "TDS", "Turbidity", "Suhu Air", "DO (opsional)", "Parameter Kustom"];

const SolutionSection = () => (
  <section id="solusi" className="py-24 relative">
    <div className="absolute inset-0 grid-pattern opacity-20" />
    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="font-display text-xs tracking-[0.3em] text-primary uppercase mb-3 block">Tentang Solusi</span>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
          Sistem Terintegrasi untuk <span className="gradient-text-cyan">Monitoring Kualitas Air</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Solusi lengkap yang menggabungkan teknologi drone, sensor presisi, dan dashboard analitik dalam satu sistem yang powerful.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4 mb-16">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-5 text-center hover:border-primary/30 transition-colors"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <item.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
            <p className="text-xs text-muted-foreground">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass rounded-xl p-8 max-w-3xl mx-auto"
      >
        <div className="flex items-center gap-2 mb-4">
          <Beaker className="w-5 h-5 text-primary" />
          <h3 className="font-display text-sm font-semibold">Parameter yang Dapat Dipantau</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {params.map((p) => (
            <span key={p} className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
              {p}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default SolutionSection;
