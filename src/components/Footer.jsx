import { Link } from "react-router-dom";
import { Facebook, Linkedin, Instagram, MapPin, Phone, Mail, Clock } from "lucide-react";

const footerLinks = {
  company: [
    { name: "About Us", path: "/about" },
    { name: "Our Services", path: "/services" },
    { name: "Features", path: "/features" },
    { name: "Gallery", path: "/gallery" },
  ],
  support: [
    { name: "Our Clients", path: "/clients" },
    { name: "Meet the Team", path: "/team" },
    { name: "Contact Us", path: "/contact" },
  ],
};

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                <span className="text-accent-foreground font-display font-bold text-xl">
                  AW
                </span>
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="font-display font-bold text-xl leading-none">ART WAREHOUSE</h3>
                <p className="text-xs text-accent mt-0.5">Private Limited</p>
              </div>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed mb-6">
              Fast, efficient, and honest, Art Warehouse has become a reputable and 
              well-known warehousing solution provider. Your satisfaction is our priority.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-primary-foreground/80 hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm">
                <MapPin size={18} className="text-accent flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80">
                  #20, 3rd Avenue, Futura Business Park, Kamarajar Salai, Manali, Chennai - 600068
                </span>
              </li>
              <li className="flex gap-3 text-sm">
                <Phone size={18} className="text-accent flex-shrink-0" />
                <a href="tel:+919940663288" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  +91 99 40 66 32 88
                </a>
              </li>
              <li className="flex gap-3 text-sm">
                <Mail size={18} className="text-accent flex-shrink-0" />
                <a href="mailto:admin@artwarehouse.in" className="text-primary-foreground/80 hover:text-accent transition-colors">
                  admin@artwarehouse.in
                </a>
              </li>
              <li className="flex gap-3 text-sm">
                <Clock size={18} className="text-accent flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  Mon - Sat: 9:00 AM - 6:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/60">
            © {currentYear} Art Warehouse Private Limited. All rights reserved.
          </p>
          <p className="text-sm text-primary-foreground/60">
            GSTIN: 33AARCA0223H1Z1
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
