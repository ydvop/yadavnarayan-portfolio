import Link from "next/link";
import { site } from "@/lib/site";
import { Jump } from "./Jump";

export function Header() {
  return (
    <header className="shell header">
      <Link href="/">{site.name}</Link>
      <nav aria-label="Main">
        <Link className="quiet" href="/work">
          Work
        </Link>
        <Jump className="quiet" to="contact">
          Contact
        </Jump>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="shell footer">
      <div>
        {site.social.map((s) => (
          <a key={s.label} className="quiet" href={s.href} target="_blank" rel="me noopener noreferrer">
            {s.label}
          </a>
        ))}
        {/* Reciprocal rel="me" link: prodbeast.in/founder points back here. */}
        <a className="quiet" href="https://www.prodbeast.in/founder" target="_blank" rel="me noopener noreferrer">
          ProdBeast
        </a>
      </div>
    </footer>
  );
}
