import { motion } from "framer-motion";
import { Mail, Linkedin } from "lucide-react";
import { teamMembers } from "@/data/team";
import teamImage from "@/assets/team-working.jpg";

export const Team = () => {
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
              Our People
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Meet the <span className="text-accent">Team</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto">
              The dedicated professionals behind Art Warehouse's success
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Photo */}
      <section className="relative -mt-12">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl overflow-hidden shadow-2xl"
          >
            <img
              src={teamImage}
              alt="Art Warehouse Team"
              className="w-full h-64 md:h-96 object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Team Members */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="section-title">Our Leadership</h2>
            <p className="section-subtitle mx-auto">
              Experienced professionals dedicated to your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-card rounded-2xl overflow-hidden shadow-md border border-border"
              >
                <div className="aspect-square bg-gradient-to-br from-primary to-charcoal-light flex items-center justify-center">
                  <span className="text-6xl font-display font-bold text-primary-foreground/30">
                    {member.image}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-semibold text-xl mb-1">
                    {member.name}
                  </h3>
                  <p className="text-accent font-medium text-sm mb-4">
                    {member.position}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {member.bio}
                  </p>
                  <div className="flex gap-3">
                    <a
                      href={member.social.linkedin}
                      className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      <Linkedin size={16} />
                    </a>
                    <a
                      href={`mailto:${member.social.email}`}
                      className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      <Mail size={16} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="section-padding bg-muted">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Join Our Team</h2>
            <p className="section-subtitle mx-auto mb-8">
              We're always looking for talented individuals to join our growing team
            </p>
            <a
              href="mailto:admin@artwarehouse.in"
              className="btn-gold"
            >
              Send Your Resume
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Team;
