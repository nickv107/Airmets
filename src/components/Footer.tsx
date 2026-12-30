import Image from "next/image";
import Link from "next/link";
import { CookiePreferencesButton } from "@/components/CookiePreferencesButton";
import { BUSINESS } from "@/lib/legal";
import { PUBLIC_SERVICE_AREAS } from "@/lib/service-areas";

const SERVICE_LINKS = [
  { label: "Real Estate Photography & Videography", href: "/services/real-estate" },
  { label: "Aircraft Listing Photography", href: "/services/aircraft-for-sale" },
  { label: "Drone Aerial Photography & Videography", href: "/services/drone-aerial" },
  { label: "FBO, Hangar & Flight School Media", href: "/services/aviation-facilities" },
] as const;

const COMPANY_LINKS = [
  { label: "Portfolio", href: "/portfolio" },
  { label: "Service Area", href: "/service-area" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export function Footer() {
  return (
    <div className="rds">
      <footer className="footer">
        <div className="rds-container footer-grid">
          <div className="footer-brand">
            <Image src="/redesign/logo-full-crop.png" alt="Airmets" width={1060} height={256} />
            <p>
              Aviation and aerial media
              <br />
              Southern California, United States
            </p>
            <p className="footer-cert">
              <span className="dot" />
              FAA Part 107 certificated remote pilot
            </p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>{BUSINESS.name}</li>
              <li>
                <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phone}</a>
              </li>
              <li>
                <a href={BUSINESS.website}>{BUSINESS.website}</a>
              </li>
              <li>
                <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              </li>
            </ul>
          </div>
          <div className="footer-areas">
            <h4>Service area</h4>
            <ul>
              {PUBLIC_SERVICE_AREAS.map((area) => (
                <li key={area.name}>{area.name}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="rds-container footer-bottom">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved. Commercial UAS operations conducted
            under FAA Part 107 by a certificated remote pilot. Portfolio imagery represents Airmets aerial work
            unless otherwise labeled as a client project.
          </p>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <CookiePreferencesButton className="" />
            <a href={`mailto:${BUSINESS.email}?subject=${encodeURIComponent("Accessibility request")}`}>
              Accessibility inquiries
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
