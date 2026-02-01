import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Features", path: "/features" },
  { name: "Our Clients", path: "/clients" },
  { name: "Meet the Team", path: "/team" },
  { name: "Gallery", path: "/gallery" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-md py-2"
          : "bg-transparent py-4"
      }`}
    >
      {/* Top Bar */}
      <div
        className={`container-custom hidden md:flex justify-end items-center gap-6 text-sm mb-2 transition-opacity duration-300 ${
          isScrolled ? "opacity-0 h-0 mb-0" : "opacity-100"
        }`}
      >
        <a
          href="mailto:admin@artwarehouse.in"
          className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
        >
          <Mail size={14} />
          admin@artwarehouse.in
        </a>
        <a
          href="tel:+919940663288"
          className="flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
        >
          <Phone size={14} />
          +91 99 40 66 32 88
        </a>
      </div>

      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
            <span className="text-primary-foreground font-display font-bold text-lg">
              AW
            </span>
          </div>
          <div className="hidden sm:flex flex-col justify-center">
            <h1 className="font-display font-bold text-lg md:text-xl text-primary leading-none">
              ART WAREHOUSE
            </h1>
            <p className="text-xs text-accent font-medium mt-0.5">
              Quality. Efficiency. Support.
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 text-sm font-medium transition-colors link-underline ${
                location.pathname === link.path
                  ? "text-accent"
                  : "text-foreground hover:text-accent"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/contact"
            className="btn-gold text-sm"
          >
            Get In Touch
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-foreground"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-t border-border"
          >
            <div className="container-custom py-4 flex flex-col gap-2">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={link.path}
                    className={`block px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                      location.pathname === link.path
                        ? "bg-accent text-accent-foreground"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <Link
                to="/contact"
                className="btn-gold text-sm text-center mt-4"
              >
                Get In Touch
              </Link>
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border text-sm text-muted-foreground">
                <a href="mailto:admin@artwarehouse.in" className="flex items-center gap-2">
                  <Mail size={14} />
                  admin@artwarehouse.in
                </a>
                <a href="tel:+919940663288" className="flex items-center gap-2">
                  <Phone size={14} />
                  +91 99 40 66 32 88
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
