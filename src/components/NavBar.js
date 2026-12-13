"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "./Container";

const links = ["Work", "Team", "Services", "Testimonials"];

export default function NavBar() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main">
      <Container className="masthead">
        <Link href="/" className="wordmark">
          <span className="studio-mark" aria-hidden="true" />
          Valyria Studios
        </Link>
        <div className="site-links">
          {links.map(label => {
            const href = "/" + label.toLowerCase();
            return (
              <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
                {label}
              </Link>
            );
          })}
        </div>
        <Link href="/services#contact" className="inquiry">Get in touch</Link>
      </Container>
    </nav>
  );
}
