import { motion } from "framer-motion";
import { features, stats } from "@/data/features";

export const Features = () => {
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
              Why Choose Us
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our <span className="text-accent">Features</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              Discover what sets Art Warehouse apart from the competition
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
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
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

      {/* Features Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">What Makes Us Different</h2>
            <p className="section-subtitle mx-auto">
              Our commitment to excellence is reflected in every aspect of our operations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-card rounded-2xl p-8 shadow-md overflow-hidden border border-border"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <div className="inline-block px-3 py-1 bg-accent/10 rounded-full text-accent text-xs font-medium mb-4">
                    {feature.stats}
                  </div>
                  <h3 className="font-display font-semibold text-xl mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-muted">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="section-title">
                Why Choose <span className="text-accent">Art Warehouse?</span>
              </h2>
              <div className="space-y-6 mt-8">
                {[
                  {
                    title: "Industry Experience",
                    desc: "Over 10 years of expertise in warehousing and logistics",
                  },
                  {
                    title: "Modern Infrastructure",
                    desc: "State-of-the-art facilities with latest technology",
                  },
                  {
                    title: "Dedicated Support",
                    desc: "24/7 customer support for all your queries",
                  },
                  {
                    title: "Competitive Pricing",
                    desc: "Best-in-class services at competitive rates",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-accent font-display font-bold">
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-primary rounded-2xl p-8 text-primary-foreground"
            >
              <h3 className="font-display font-semibold text-2xl mb-6">
                Ready to Experience the Difference?
              </h3>
              <p className="text-primary-foreground/80 mb-8">
                Let us show you why hundreds of businesses trust Art Warehouse for their 
                warehousing needs.
              </p>
              <a
                href="https://wa.me/919940663288"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold w-full text-center"
              >
                Get Started Today
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Features;
