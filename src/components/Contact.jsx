import { ArrowUpRight, Check, Copy, Github } from "lucide-react";
import { useEffect, useRef, useState } from "react";
export default function Contact() {
  const [status, setStatus] = useState("");
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText("https://github.com/vince121704");
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 3500);
  }
  return (
    <section id="contact" className="section shell contact-section">
      <div>
        <h2>
          Let’s make
          <br />
          something matter<span>.</span>
        </h2>
        <p>
          Have an idea, a question, or a project in mind?
          <br />
          Find me on GitHub. I’d love to connect.
        </p>
      </div>
      <div className="contact-actions">
        <a
          className="button primary"
          href="https://github.com/vince121704"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={20} /> Visit my GitHub <ArrowUpRight size={18} />
        </a>
        <button className="copy-button" onClick={copy}>
          {status === "copied" ? <Check size={16} /> : <Copy size={16} />}{" "}
          {status === "copied" ? "Profile link copied" : "Copy profile link"}
        </button>
        <p className="copy-status" role="status">
          {status === "failed"
            ? "Copy unavailable. Use the GitHub link above."
            : ""}
        </p>
      </div>
    </section>
  );
}
