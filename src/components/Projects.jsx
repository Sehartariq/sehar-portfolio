import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";
import DemoVideo from "./DemoVideo";
import { projects } from "../data/content";
import "./Projects.css";

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <SectionHeading icon="map" title="Projects" subtitle="a few things I've built & studied" />

      <div className="projects-list">
        {projects.map((p, i) => (
          <motion.article
            className="project-card panel"
            key={p.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: (i % 2) * 0.1 }}
          >
            <figure className="project-photo">
              {p.video ? (
                <DemoVideo src={p.video} poster={p.image} name={p.name} />
              ) : p.image ? (
                <img src={p.image} alt={p.name} />
              ) : (
                <Icon name={p.icon} size={72} />
              )}
              {p.caption && <figcaption className="font-hand">{p.caption}</figcaption>}
            </figure>

            <div className="project-content">
              <p className="project-meta">
                <Icon name={p.icon} size={28} /> {p.date} · {p.location}
              </p>
              <h3 className="project-name font-display">{p.name}</h3>
              <p className="project-blurb">{p.blurb}</p>
              <ul className="project-points">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <p className="project-stack">
                <span className="font-hand">made with</span> {p.stack.join(", ")}
              </p>
              <a
                className="btn btn-ghost project-link"
                href={p.link}
                target={p.link && p.link !== "#" ? "_blank" : undefined}
                rel="noreferrer"
              >
                See the source →
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
