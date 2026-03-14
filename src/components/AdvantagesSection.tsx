import { motion } from "framer-motion";
import { Zap, Monitor, Settings, Waves, Brain, Cloud, Wrench } from "lucide-react";

const items = [
  { icon: Zap, title: "Monitoring Lebih Cepat", desc: "Tanpa pengecekan manual berulang, hemat waktu dan tenaga" },
  { icon: Monitor, title: "Dashboard Real-time", desc: "Tampilan data yang mudah dipahami dan selalu terbaru" },
  { icon: Settings, title: "Custom Sesuai Kebutuhan", desc: "Dapat dikustomisasi sesuai spesifikasi proyek Anda" },
  { icon: Waves, title: "Berbagai Jenis Perairan", desc: "Cocok untuk sungai, kolam, tambak, waduk, dan lainnya" },
  { icon: Brain, title: "Keputusan Lebih Akurat", desc: "Data presisi untuk pengambilan keputusan yang tepat" },
  { icon: Cloud, title: "Integrasi IoT & Cloud", desc: "Sensor, cloud, dan visualisasi data dalam satu ekosistem" },
  { icon: Wrench, title: "Prototype hingga Produksi", desc: "Untuk riset, tugas akhir, maupun implementasi lapangan" },
];

const AdvantagesSection = () => (
  <section id="keunggulan" className="py-24 relative">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="font-display text-xs tracking-[0.3em] text-secondary uppercase mb-3 block">Keunggulan</span>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
          Kenapa <span className="gradient-text-purple">Sistem Kami</span> Unggul?
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass rounded-xl p-6 group hover:border-secondary/40 transition-all hover:glow-purple"
          >
            <div className="w-11 h-11 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
              <item.icon className="w-5 h-5 text-secondary" />
            </div>
            <h3 className="font-semibold mb-2">{item.title}</h3>
            <p className="text-sm text-muted-foreground">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AdvantagesSection;
