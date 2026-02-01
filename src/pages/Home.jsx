import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import heroImage from "@/assets/hero-warehouse.jpg";
import { stats } from "@/data/features";

export const Home = () => {
  return (
    <main className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="hero-overlay"></div>
        </div>

        <div className="relative z-10 container-custom text-center text-white py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 bg-accent/20 backdrop-blur-sm rounded-full text-accent text-sm font-medium mb-6">
              Quality. Efficiency. Support.
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              WELCOME TO{" "}
              <span className="text-accent">ART WAREHOUSE</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
              Your Satisfaction Is Our Priority. Since day one, our talented team 
              works hard every day to provide the best warehousing services for our clients.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/919940663288"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold inline-flex items-center justify-center gap-2"
              >
                <Phone size={18} />
                WhatsApp 9940663288
              </a>
              <Link
                to="/services"
                className="px-6 py-3 border-2 border-white text-white font-medium rounded-md hover:bg-white hover:text-primary transition-all inline-flex items-center justify-center gap-2"
              >
                Our Services
                <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-white"
              animate={{ y: [0, 16, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-12">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-display font-bold text-accent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-primary-foreground/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-accent font-medium text-sm uppercase tracking-wider">
                About Us
              </span>
              <h2 className="section-title mt-2">
                ALL ABOUT{" "}
                <span className="text-accent">ART WAREHOUSE</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                <strong>Professionalism. Excellence. Timeliness.</strong>
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Fast, efficient, and honest, Art Warehouse has become a reputable and 
                well-known Warehouse. Our team is up for every job, managing projects 
                with the skill and experience our clients have come to expect.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We want our customers to be satisfied with our work, which is why we 
                provide open communication channels throughout the duration of each project.
              </p>
              <Link to="/about" className="btn-gold inline-flex items-center gap-2">
                Learn More About Us
                <ArrowRight size={18} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={heroImage}
                  alt="Art Warehouse Facility"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-lg">
                <div className="text-3xl font-display font-bold">10+</div>
                <div className="text-sm">Years Experience</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              What We Offer
            </span>
            <h2 className="section-title mt-2">Our Services</h2>
            <p className="section-subtitle mx-auto">
              Comprehensive warehousing and logistics solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Warehousing Solutions", desc: "State-of-the-art storage facilities" },
              { title: "Logistics & Distribution", desc: "Efficient transportation services" },
              { title: "Packaging Services", desc: "Professional packaging solutions" },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-md card-hover"
              >
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <div className="w-6 h-6 rounded bg-accent"></div>
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm">{service.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/services" className="btn-outline-gold inline-flex items-center gap-2">
              View All Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              GET IN TOUCH
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Questions, comments or requests? Feel free to reach out, we'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:admin@artwarehouse.in"
                className="btn-gold"
              >
                Email Us
              </a>
              <a
                href="https://wa.me/919940663288"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border-2 border-primary-foreground text-primary-foreground font-medium rounded-md hover:bg-primary-foreground hover:text-primary transition-all"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Home;
