import { motion } from "framer-motion";
import {
  Plane, Activity, BarChart3, Bell, CalendarDays, FileSpreadsheet,
  History, CheckCircle, LineChart, Globe, Palette
} from "lucide-react";

const features = [
  { icon: Plane, label: "Drone Monitoring" },
  { icon: Activity, label: "Sensor Kualitas Air" },
  { icon: BarChart3, label: "Dashboard Analitik" },
  { icon: Bell, label: "Notifikasi Status" },
  { icon: CalendarDays, label: "Filter Berdasarkan Tanggal" },
  { icon: FileSpreadsheet, label: "Export Excel & PDF" },
  { icon: History, label: "Histori Pemantauan" },
  { icon: CheckCircle, label: "Status Layak / Tidak Layak" },
  { icon: LineChart, label: "Grafik Multi Parameter" },
  { icon: Globe, label: "Akses Dashboard via Web" },
  { icon: Palette, label: "Custom Branding Klien" },
];

const FeaturesSection = () => (
  <section id="fitur" className="py-24 relative">
    <div className="absolute inset-0 topo-pattern opacity-20" />
    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="font-display text-xs tracking-[0.3em] text-primary uppercase mb-3 block">Fitur Sistem</span>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
          Fitur Lengkap untuk <span className="gradient-text-cyan">Monitoring Profesional</span>
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-5xl mx-auto">
        {features.map((f, i) => (
          <motion.div
            key={f.label}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="glass rounded-xl px-5 py-4 flex items-center gap-3 hover:border-primary/30 transition-colors"
          >
            <f.icon className="w-5 h-5 text-primary flex-shrink-0" />
            <span className="text-sm font-medium">{f.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
