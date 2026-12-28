import Image from "next/image";
import Link from "next/link";
import { assets } from "@/config/assets";
import { footerGroups } from "@/data/home";

const anchors: Record<string, string> = {
  Residential: "#disciplines",
  Commercial: "#disciplines",
  "Resorts & Hotels": "#disciplines",
  "Weekend Homes": "#projects",
  "For NRIs": "#locations",
  International: "/international",
  "About Us": "/about-us",
  "Contact Us": "#contact",
  Projects: "/projects",
  Blogs: "/blog",
};

export function SiteFooter({
  sectionBaseHref = "",
  contactHref = "#contact",
}: {
  sectionBaseHref?: "" | "/";
  contactHref?: string;
} = {}) {
  return (
    <footer className="site-footer relative overflow-hidden bg-ink" aria-label="Site footer">
      <div className="footer-main content-container grid">
        <div className="footer-brand">
          <Link href="/" aria-label="Decofice home">
            <Image src={assets.footerLogo} width={66} height={64} alt="Decofice" />
          </Link>
          <p>Experience The Dream</p>
          <Image src={assets.rules.footerShort} width={173} height={1} alt="" />
          <div className="footer-socials flex">
            {["Facebook", "Instagram", "LinkedIn", "Twitter"].map((name, index) => (
              <Image key={name} src={assets.socialIcons[index]} width={32} height={32} alt={name} />
            ))}
          </div>
        </div>
        {footerGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2>{group.title}</h2>
            <ul>
              {group.links.map((label) => {
                const href =
                  label === "Contact Us"
                    ? contactHref
                    : (anchors[label] ??
                      `/${label.toLowerCase().replaceAll(" & ", "-").replaceAll(" / ", "-").replaceAll(" ", "-")}`);

                return (
                  <li key={label}>
                    <a
                      href={
                        href.startsWith("#") && label !== "Contact Us"
                          ? `${sectionBaseHref}${href}`
                          : href
                      }
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>
      <div className="footer-bottom content-container">
        <Image src={assets.rules.footer} width={1248} height={1} alt="" className="footer-rule" />
        <div className="footer-bottom-row flex items-center">
          <p>Copyright © 2027 Decofice Technologies Private Limited | All rights reserved</p>
          <p>
            <a href="/privacy-policy">Privacy Policy</a> · <a href="/terms-conditions">Terms</a>
          </p>
          <div className="footer-certifications flex items-center">
            {assets.paymentMethods.map((src, index) => (
              <Image
                key={src}
                src={src}
                width={index < 3 ? 36 : 37}
                height={index === 4 ? 37 : 35}
                alt={["UPI", "Mastercard", "Visa", "RuPay", "American Express"][index]}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="footer-wordmark font-sora font-bold" aria-hidden="true">
        <span className="footer-wordmark-text">
          {[..."DECOFICE"].map((letter, index) => (
            <span key={`${letter}-${index}`}>{letter}</span>
          ))}
        </span>
        <span className="footer-wordmark-blur" aria-hidden="true">
          {[..."DECOFICE"].map((letter, index) => (
            <span key={`${letter}-${index}`}>{letter}</span>
          ))}
        </span>
      </div>
    </footer>
  );
}
