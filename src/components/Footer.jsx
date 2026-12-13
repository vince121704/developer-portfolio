import { ArrowUp } from "lucide-react";
export default function Footer() {
  return (
    <footer className="shell footer">
      <a href="#" className="wordmark">
        vince<span>.</span>
      </a>
      <p>© {new Date().getFullYear()} Vince Andrew Lacuesta</p>
      <a href="#">
        Back to top <ArrowUp size={16} />
      </a>
    </footer>
  );
}
