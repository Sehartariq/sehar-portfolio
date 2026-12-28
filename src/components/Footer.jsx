import Icon from "./Icon";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer font-body">
      <span><Icon name="sprig" size={22} /> © {new Date().getFullYear()} Sehar Tariq, made with care</span>
      <span className="footer-note">thanks for stopping by <span className="blink"><Icon name="sparkle" size={20} /></span></span>
    </footer>
  );
}
