import { motion } from "framer-motion";
import { Box, BarChart3, Building2 } from "lucide-react";

const packages = [
  {
    icon: Box,
    name: "Basic Prototype",
    desc: "Cocok untuk kebutuhan tugas akhir, prototype awal, atau proof-of-concept sederhana.",
    features: ["Drone dasar", "1–2 sensor", "Dashboard sederhana", "Visualisasi data dasar"],
    accent: "primary",
  },
  {
    icon: BarChart3,
    name: "Professional Monitoring",
    desc: "Untuk kebutuhan riset, monitoring lapangan, atau proyek profesional dengan fitur lengkap.",
    features: ["Drone monitoring", "Multi sensor", "Dashboard analitik", "Export data", "Histori pemantauan"],
    accent: "secondary",
    popular: true,
  },
  {
    icon: Building2,
    name: "Custom Enterprise",
    desc: "Solusi skala besar yang fully custom untuk instansi, industri, atau proyek enterprise.",
    features: ["Full custom drone", "Sensor kustom", "Dashboard enterprise", "Branding klien", "Support lanjutan", "Integrasi API"],
    accent: "primary",
  },
];

const PricingSection = () => (
  <section id="paket" className="py-24 relative">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="font-display text-xs tracking-[0.3em] text-primary uppercase mb-3 block">Paket</span>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
          Pilih <span className="gradient-text-cyan">Paket</span> Sesuai Kebutuhan
        </h2>
        <p className="text-muted-foreground text-sm">
          Harga menyesuaikan spesifikasi, fitur, sensor, dan kebutuhan integrasi.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {packages.map((pkg, i) => (
          <motion.div
            key={pkg.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className={`glass rounded-2xl p-6 flex flex-col relative ${pkg.popular ? "border-secondary/40 glow-purple" : "hover:border-primary/30"} transition-all`}
          >
            {pkg.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-bold">
                Populer
              </span>
            )}
            <div className={`w-12 h-12 rounded-xl ${pkg.accent === "secondary" ? "bg-secondary/10" : "bg-primary/10"} flex items-center justify-center mb-4`}>
              <pkg.icon className={`w-6 h-6 ${pkg.accent === "secondary" ? "text-secondary" : "text-primary"}`} />
            </div>
            <h3 className="font-display text-lg font-bold mb-2">{pkg.name}</h3>
            <p className="text-sm text-muted-foreground mb-6">{pkg.desc}</p>
            <ul className="space-y-2 mb-8 flex-1">
              {pkg.features.map((f) => (
                <li key={f} className="text-sm flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full ${pkg.accent === "secondary" ? "bg-secondary" : "bg-primary"}`} />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="https://wa.me/6289516571179"
              target="_blank"
              rel="noopener noreferrer"
              className={`block text-center py-3 rounded-xl font-semibold text-sm transition-opacity hover:opacity-90 ${
                pkg.accent === "secondary"
                  ? "bg-secondary text-secondary-foreground"
                  : "border border-primary text-primary hover:bg-primary/10"
              }`}
            >
              Konsultasikan
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PricingSection;
