import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { clients, clientLogos } from "@/data/clients";

export const Clients = () => {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-primary overflow-hidden">
        <div className="container-custom relative z-10 text-center text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-accent/20 rounded-full text-accent text-sm font-medium mb-4">
              Our Partners
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our <span className="text-accent">Clients</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Trusted by leading businesses across industries
            </p>
          </motion.div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-12 bg-muted overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-8">
            {clientLogos.map((logo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="w-32 h-16 bg-card rounded-lg shadow-sm flex items-center justify-center"
              >
                <span className="font-display font-semibold text-muted-foreground">
                  {logo}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="section-subtitle mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clients.map((client, index) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl p-8 shadow-md border border-border relative"
              >
                <div className="absolute top-6 right-6 text-accent/20">
                  <Quote size={40} />
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center">
                    <span className="font-display font-bold text-lg text-accent-foreground">
                      {client.logo}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold">{client.name}</h4>
                    <p className="text-sm text-muted-foreground">{client.author}</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4 italic">
                  "{client.testimonial}"
                </p>
                <p className="text-sm text-accent font-medium">{client.position}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="section-padding bg-primary text-primary-foreground">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { value: "500+", label: "Happy Clients" },
              { value: "10+", label: "Years of Trust" },
              { value: "99.9%", label: "Satisfaction Rate" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-accent mb-2">
                  {stat.value}
                </div>
                <div className="text-primary-foreground/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Join Our Growing Client Base</h2>
            <p className="section-subtitle mx-auto mb-8">
              Partner with Art Warehouse and experience the difference
            </p>
            <a
              href="https://wa.me/919940663288"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold"
            >
              Get Started Today
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Clients;
