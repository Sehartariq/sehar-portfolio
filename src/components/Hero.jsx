import { motion } from "framer-motion";
import { profile, seedPacket } from "../data/content";
import Icon from "./Icon";
import SunflowerPlate from "./SunflowerPlate";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-frame panel">
        <div className="hero-text">
        <div className="hero-frame-header">
          <span><Icon name="wheat" size={28} /> {profile.status}</span>
          <span><Icon name="pin" size={26} /> {profile.location}</span>
        </div>

        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
        >
          {profile.role}
        </motion.p>

        <motion.h1
          className="hero-name font-display"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {profile.name}
        </motion.h1>

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.5 }}
        >
          <a className="btn btn-primary" href={profile.resume}>
            <Icon name="sunflower" size={28} /> Download resume
          </a>
          <a className="btn btn-ghost" href="#contact">
            <Icon name="envelope" size={26} /> Say hello
          </a>
        </motion.div>

        </div>

        <motion.div
          className="hero-note"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="packet">
            <p className="packet-title font-display">{seedPacket.title}</p>
            <div className="packet-window">
              <SunflowerPlate />
            </div>
            <dl className="packet-rows">
              {seedPacket.rows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd className="font-display">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </div>

      <div className="hero-scroll-cue font-hand">
        <span>keep scrolling</span>
        <span className="hero-scroll-arrow">↓</span>
      </div>
    </section>
  );
}
