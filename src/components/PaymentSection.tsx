import { motion } from "framer-motion";
import { CreditCard, ShieldCheck, Zap } from "lucide-react";

const PaymentSection = () => (
  <section id="pembayaran" className="py-24 relative">
    <div className="absolute inset-0 topo-pattern opacity-10" />
    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <span className="font-display text-xs tracking-[0.3em] text-primary uppercase mb-3 block">Pembayaran</span>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
          Pembayaran Mudah via <span className="gradient-text-cyan">Scalev</span>
        </h2>
        <p className="text-muted-foreground text-sm max-w-lg mx-auto">
          Lakukan pembayaran dengan aman dan cepat melalui platform Scalev. Proses otomatis, transparan, dan terpercaya.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-strong rounded-2xl p-8 sm:p-12 max-w-2xl mx-auto text-center glow-cyan"
      >
        <div className="flex justify-center gap-6 mb-8">
          {[
            { icon: ShieldCheck, label: "Aman & Terenkripsi" },
            { icon: Zap, label: "Proses Instan" },
            { icon: CreditCard, label: "Multi Metode Bayar" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-xs text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>

        <p className="text-sm text-muted-foreground mb-8">
          Klik tombol di bawah untuk melanjutkan ke halaman pembayaran Scalev. Anda akan diarahkan ke portal pembayaran yang aman.
        </p>

        <a
          href="https://scalev.id/PLACEHOLDER_LINK"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-10 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-base glow-cyan hover:opacity-90 transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98]"
        >
          <CreditCard className="w-5 h-5" />
          Bayar Sekarang
        </a>

        <p className="text-xs text-muted-foreground mt-4">
          Powered by Scalev — Payment Gateway Terpercaya
        </p>
      </motion.div>
    </div>
  </section>
);

export default PaymentSection;
