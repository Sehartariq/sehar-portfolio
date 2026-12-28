import { useEffect, useState } from "react";
import Icon from "./Icon";
import "./ThemeToggle.css";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("sehar-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved ? saved === "dark" : prefersDark;
    setDark(initial);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    localStorage.setItem("sehar-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      className="theme-toggle"
      onClick={() => setDark((d) => !d)}
      aria-label={dark ? "Switch to daytime" : "Switch to nighttime"}
      title={dark ? "Switch to daytime" : "Switch to nighttime, with fireflies"}
    >
      <Icon name={dark ? "moon" : "sun"} size={26} />
    </button>
  );
}
