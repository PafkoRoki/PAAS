import { assetUrl } from "../catalog";
import "./Footer.css";

const LINKS = [
  { label: "GitHub", href: "https://github.com/pafkoroki", icon: "site/icons/github.svg" },
  { label: "Behance", href: "https://www.behance.net/pawerokicki", icon: "site/icons/behance.svg" },
];

/** Minimal footer: logo, copyright and the GitHub and Behance links. */
export default function Footer() {
  return (
    <div className="footer-bar">
      <img src={assetUrl("site/logo.svg")} alt="PAAS" className="footer-logo" />
      <p className="footer-copy">© 2026 P A A S</p>
      <div className="footer-links">
        {LINKS.map(({ label, href, icon }) => (
          <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
            <img src={assetUrl(icon)} alt="" />
          </a>
        ))}
      </div>
    </div>
  );
}
