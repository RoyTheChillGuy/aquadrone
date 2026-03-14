import { motion } from "framer-motion";
import { Activity, Droplets, Eye, Download, FileSpreadsheet, CalendarDays, Wifi } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const chartData = [
  { name: "08:00", pH: 7.2, TDS: 320, Turbidity: 4.1 },
  { name: "08:30", pH: 7.1, TDS: 315, Turbidity: 4.3 },
  { name: "09:00", pH: 7.3, TDS: 330, Turbidity: 3.8 },
  { name: "09:30", pH: 7.0, TDS: 310, Turbidity: 4.5 },
  { name: "10:00", pH: 7.4, TDS: 340, Turbidity: 3.6 },
  { name: "10:30", pH: 7.2, TDS: 325, Turbidity: 4.0 },
  { name: "11:00", pH: 7.3, TDS: 335, Turbidity: 3.9 },
  { name: "11:30", pH: 7.1, TDS: 318, Turbidity: 4.2 },
  { name: "12:00", pH: 7.5, TDS: 345, Turbidity: 3.5 },
  { name: "12:30", pH: 7.2, TDS: 328, Turbidity: 4.0 },
];

const paramCards = [
  { label: "pH Level", value: "7.2", unit: "pH", status: "Layak", statusColor: "text-status-good", borderColor: "border-status-good/30", icon: Activity },
  { label: "TDS", value: "328", unit: "ppm", status: "Layak", statusColor: "text-status-good", borderColor: "border-status-good/30", icon: Droplets },
  { label: "Turbidity", value: "4.0", unit: "NTU", status: "Layak", statusColor: "text-status-good", borderColor: "border-status-good/30", icon: Eye },
];

const DashboardSection = () => (
  <section id="dashboard" className="py-24 relative">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <span className="font-display text-xs tracking-[0.3em] text-primary uppercase mb-3 block">Demo Dashboard</span>
        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
          <span className="gradient-text-cyan">Water Quality</span> Enterprise Dashboard
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Contoh tampilan dashboard monitoring yang akan dibangun untuk kebutuhan proyek Anda.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass-strong rounded-2xl p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto glow-cyan"
      >
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-status-good animate-pulse-glow" />
            <h3 className="font-display text-sm sm:text-base font-semibold">Water Quality Enterprise Dashboard</h3>
            <span className="flex items-center gap-1 text-xs text-primary">
              <Wifi className="w-3 h-3" /> Live
            </span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="glass flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs">
              <CalendarDays className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-muted-foreground">13 Mar 2026</span>
            </div>
            <button className="glass flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-primary hover:bg-primary/10 transition-colors">
              <FileSpreadsheet className="w-3.5 h-3.5" /> Excel
            </button>
            <button className="glass flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-secondary hover:bg-secondary/10 transition-colors">
              <Download className="w-3.5 h-3.5" /> PDF
            </button>
          </div>
        </div>

        {/* Parameter Cards */}
        <div className="grid sm:grid-cols-3 gap-4 mb-6">
          {paramCards.map((card) => (
            <div key={card.label} className={`glass rounded-xl p-4 border ${card.borderColor}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <card.icon className="w-3.5 h-3.5" />
                  {card.label}
                </span>
                <span className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full">real-time</span>
              </div>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-3xl font-bold font-display">{card.value}</span>
                <span className="text-sm text-muted-foreground">{card.unit}</span>
              </div>
              <span className={`text-xs font-semibold ${card.statusColor}`}>● {card.status}</span>
            </div>
          ))}
        </div>

        {/* Chart */}
        <div className="glass rounded-xl p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold">Grafik Monitoring Kualitas Air</h4>
            <span className="text-xs text-muted-foreground">10 data terakhir</span>
          </div>
          <div className="h-64 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222 30% 18%)" />
                <XAxis dataKey="name" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} stroke="hsl(222 30% 18%)" />
                <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} stroke="hsl(222 30% 18%)" />
                <Tooltip
                  contentStyle={{
                    background: "hsl(222 40% 10% / 0.95)",
                    border: "1px solid hsl(222 30% 25%)",
                    borderRadius: "8px",
                    color: "hsl(210 40% 95%)",
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="pH" stroke="hsl(190 95% 50%)" strokeWidth={2} dot={{ r: 3, fill: "hsl(190 95% 50%)" }} />
                <Line type="monotone" dataKey="TDS" stroke="hsl(270 80% 60%)" strokeWidth={2} dot={{ r: 3, fill: "hsl(270 80% 60%)" }} />
                <Line type="monotone" dataKey="Turbidity" stroke="hsl(142 76% 45%)" strokeWidth={2} dot={{ r: 3, fill: "hsl(142 76% 45%)" }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default DashboardSection;
