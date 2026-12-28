import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";
import { profile } from "../data/content";
import "./Contact.css";

const LINKS = [
  { label: "Email", icon: "envelope", value: profile.email, href: `mailto:${profile.email}` },
  { label: "GitHub", icon: "cat", value: "github.com/Sehartariq", href: profile.github },
  { label: "LinkedIn", icon: "briefcase", value: "linkedin.com/in/sehar-tariq", href: profile.linkedin },
  { label: "Phone", icon: "phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
];

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <SectionHeading icon="cottage" title="Say Hello" subtitle="my door's always open" />

      <motion.div
        className="contact-panel panel"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="contact-headline font-display">
          Looking for an AI intern who also draws?
        </h3>
        <p className="contact-sub">
          Open to AI/ML internships, research collaborations, and entry-level
          roles.
        </p>

        <div className="contact-links">
          {LINKS.map((l) => (
            <a
              className="contact-link"
              href={l.href}
              key={l.label}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
            >
              <Icon name={l.icon} size={34} />
              <span className="contact-link-text">
                <span className="contact-link-label">{l.label}</span>
                <span className="contact-link-value">{l.value}</span>
              </span>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
