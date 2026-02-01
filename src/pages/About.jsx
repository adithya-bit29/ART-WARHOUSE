import { motion } from "framer-motion";
import { Check } from "lucide-react";
import aboutImage from "@/assets/about-warehouse.jpg";
import teamImage from "@/assets/team-working.jpg";
import { stats } from "@/data/features";

const values = [
  "Professionalism in every interaction",
  "Excellence in service delivery",
  "Timeliness and reliability",
  "Customer satisfaction first",
  "Transparent communication",
  "Continuous improvement",
];

export const About = () => {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NCAwLTE4IDguMDYtMTggMThzOC4wNiAxOCAxOCAxOCAxOC04LjA2IDE4LTE4LTguMDYtMTgtMTgtMTh6bTAgMmMxLjEgMCAyIC45IDIgMnMtLjkgMi0yIDItMi0uOS0yLTIgLjktMiAyLTJ6IiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMiIvPjwvZz48L3N2Zz4=')]"></div>
        </div>
        <div className="container-custom relative z-10 text-center text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-accent/20 rounded-full text-accent text-sm font-medium mb-4">
              About Us
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              ALL ABOUT <span className="text-accent">ART WAREHOUSE</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Professionalism. Excellence. Timeliness.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-accent">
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
                <div className="text-3xl md:text-4xl font-display font-bold text-accent-foreground mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-accent-foreground/80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Fast, efficient, and honest, Art Warehouse has become a reputable and 
                well-known Warehouse solution provider in Chennai. Our team is up for 
                every job, managing projects with the skill and experience our clients 
                have come to expect.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We want our customers to be satisfied with our work, which is why we 
                provide open communication channels throughout the duration of each project.
                Our commitment to excellence has helped us build lasting relationships with 
                clients across various industries.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Located in the heart of Chennai's industrial zone, our state-of-the-art 
                facilities are designed to handle all your warehousing needs with precision 
                and care.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={aboutImage}
                  alt="Our Warehouse Facility"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={teamImage}
                  alt="Our Team"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <h2 className="section-title">Our Values</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                At Art Warehouse, our values guide everything we do. We believe in 
                building long-term relationships based on trust, quality, and mutual success.
              </p>
              <ul className="space-y-4">
                {values.map((value, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <Check size={14} className="text-accent-foreground" />
                    </div>
                    <span className="text-foreground">{value}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Our Location</h2>
            <p className="section-subtitle mx-auto mb-8">
              Strategically located for easy access and efficient logistics
            </p>
            <div className="bg-card rounded-2xl p-8 shadow-lg max-w-2xl mx-auto">
              <p className="text-lg text-foreground mb-4">
                #20, 3rd Avenue, Futura Business Park, Kamarajar Salai, Manali, Chennai - 600068
              </p>
              <p className="text-muted-foreground">
                GSTIN: 33AARCA0223H1Z1
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default About;
