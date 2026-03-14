import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Apakah drone dan dashboard bisa dikustom?", a: "Ya, seluruh sistem baik drone, sensor, maupun dashboard dapat dikustomisasi sesuai kebutuhan spesifik proyek Anda." },
  { q: "Apakah sistem bisa menampilkan data real-time?", a: "Tentu. Sistem kami mendukung transmisi data secara real-time sehingga dashboard selalu menampilkan informasi terbaru." },
  { q: "Apakah bisa ditambah sensor lain?", a: "Ya, sensor dapat ditambah atau diganti sesuai kebutuhan. Kami mendukung berbagai jenis sensor kualitas air." },
  { q: "Apakah dashboard bisa diakses via web?", a: "Ya, dashboard berbasis web dan bisa diakses melalui browser di perangkat desktop maupun mobile." },
  { q: "Apakah bisa dibuat untuk kebutuhan riset atau industri?", a: "Absolut. Kami melayani kebutuhan mulai dari prototype tugas akhir hingga implementasi skala industri dan enterprise." },
  { q: "Apakah tersedia export laporan?", a: "Ya, dashboard mendukung export data ke format Excel dan PDF untuk kebutuhan pelaporan dan dokumentasi." },
  { q: "Berapa lama estimasi pengerjaan?", a: "Durasi pengerjaan bervariasi tergantung kompleksitas. Untuk prototype dasar sekitar 2–4 minggu, sedangkan sistem enterprise bisa 1–3 bulan." },
];

const FAQSection = () => (
  <section id="faq" className="py-24 relative">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="font-display text-xs tracking-[0.3em] text-secondary uppercase mb-3 block">FAQ</span>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold">
          Pertanyaan yang <span className="gradient-text-purple">Sering Diajukan</span>
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="glass rounded-xl px-5 border-none">
              <AccordionTrigger className="text-sm font-medium hover:no-underline hover:text-primary py-4">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm text-muted-foreground pb-4">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  </section>
);

export default FAQSection;
