import { Droplets, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-12">
    <div className="container mx-auto px-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Droplets className="w-6 h-6 text-primary" />
            <span className="font-display text-base font-bold gradient-text-cyan">AQUADRONE</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Jasa pembuatan drone water quality checker dengan dashboard monitoring real-time untuk kebutuhan industri, riset, dan lingkungan.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm">Navigasi</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#solusi" className="hover:text-primary transition-colors">Solusi</a></li>
            <li><a href="#keunggulan" className="hover:text-primary transition-colors">Keunggulan</a></li>
            <li><a href="#fitur" className="hover:text-primary transition-colors">Fitur</a></li>
            <li><a href="#dashboard" className="hover:text-primary transition-colors">Dashboard</a></li>
            <li><a href="#paket" className="hover:text-primary transition-colors">Paket</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm">Layanan</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Pembuatan Drone Monitoring</li>
            <li>Dashboard Kualitas Air</li>
            <li>Integrasi Sensor IoT</li>
            <li>Konsultasi Teknis</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-sm">Kontak</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <a href="https://wa.me/6289516571179" className="hover:text-primary transition-colors">+62 895-1657-1179</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" />
              <a href="mailto:aroya.ppa@gmail.com" className="hover:text-primary transition-colors">aroya.ppa@gmail.com</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-primary mt-0.5" />
              <span>Jakarta, Indonesia</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border pt-6 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} AQUADRONE. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
