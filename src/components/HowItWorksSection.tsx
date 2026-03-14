import { motion } from "framer-motion";
import { Plane, Activity, Send, BarChart3, Brain } from "lucide-react";

const steps = [
  { icon: Plane, title: "Drone Melakukan Survei", desc: "Drone berjalan ke area perairan yang ditentukan untuk melakukan pemantauan." },
  { icon: Activity, title: "Sensor Membaca Parameter", desc: "Sensor mendeteksi dan membaca parameter kualitas air secara presisi." },
  { icon: Send, title: "Data Dikirim ke Sistem", desc: "Data dari sensor ditransmisikan secara real-time ke server / cloud." },
  { icon: BarChart3, title: "Dashboard Menampilkan Hasil", desc: "Data divisualisasikan dalam dashboard yang informatif dan mudah dipahami." },
  { icon: Brain, title: "Analisis & Keputusan", desc: "Pengguna menganalisis kondisi air dan mengambil keputusan tepat." },
];

const HowItWorksSection = () => (
  <section id="cara-kerja" className="py-24 relative">
    <div className="absolute inset-0 grid-pattern opacity-20" />
    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="font-display text-xs tracking-[0.3em] text-secondary uppercase mb-3 block">Cara Kerja</span>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold">
          Alur Kerja <span className="gradient-text-purple">Sistem Kami</span>
        </h2>
      </motion.div>

      <div className="max-w-3xl mx-auto space-y-6">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-xl p-6 flex items-start gap-5 hover:border-secondary/30 transition-colors"
          >
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center relative">
              <step.icon className="w-5 h-5 text-secondary" />
              <span className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-secondary text-secondary-foreground text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
            </div>
            <div>
              <h3 className="font-semibold mb-1">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default HowItWorksSection;
