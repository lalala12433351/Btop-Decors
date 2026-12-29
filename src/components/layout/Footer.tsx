import Image from "next/image";
import Link from "next/link";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "@/components/icons";
import { CONTACT } from "@/lib/contact";
import { images } from "@/lib/images";
import { NAV_LINKS } from "@/lib/navigation";

const headingClass = "type-heading text-[20px] text-ink";
const linkClass =
  "inline-block py-2.5 sm:py-1.5 underline-offset-4 transition hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-deep";

const SOCIAL_LINKS = [
  { name: "Instagram", href: CONTACT.social.instagram, Icon: InstagramIcon },
  { name: "Facebook", href: CONTACT.social.facebook, Icon: FacebookIcon },
  { name: "LinkedIn", href: CONTACT.social.linkedin, Icon: LinkedInIcon },
];

export default function Footer() {
  const { logoDark: logo } = images.brand;

  return (
    <footer className="border-t border-primary/40 bg-cream text-[15px] leading-relaxed text-muted sm:text-[16px]">
      <div className="site-container grid grid-cols-[auto_auto] justify-between gap-x-6 gap-y-12 py-16 sm:grid-cols-2 sm:justify-normal sm:gap-12 sm:py-20 lg:grid-cols-[repeat(4,auto)] lg:justify-between lg:gap-10 xl:py-24">
        <div className="col-span-2 sm:col-span-1">
          <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} unoptimized className="h-[110px] w-auto" />
          <ul className="mt-8 flex gap-3">
            {SOCIAL_LINKS.map(({ name, href, Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Btop Decors on ${name}`}
                  className="flex size-11 items-center justify-center rounded-full border border-primary text-ink transition hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <h2 className={headingClass}>Address</h2>
          <address className="mt-6 not-italic">
            <a
              href={CONTACT.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open in Google Maps"
              className="underline-offset-4 transition hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-deep"
            >
              {CONTACT.address.map((line) => (
                <span key={line} className="lg:block">
                  {line}{" "}
                </span>
              ))}
            </a>
          </address>
        </div>

        <div>
          <h2 className={headingClass}>Contact us</h2>
          <ul className="mt-3.5 sm:mt-4.5">
            <li>
              <a href={`mailto:${CONTACT.email}`} className={linkClass}>
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={CONTACT.phone.href} className={linkClass}>
                {CONTACT.phone.label}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer">
          <h2 className={headingClass}>Explore</h2>
          <ul className="mt-3.5 sm:mt-4.5">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Extra room at the bottom on phones so the floating "Let's talk" button does not cover the line */}
      <p className="border-t border-primary/30 px-5 pt-8 pb-24 text-center text-[14px] sm:pb-8">© Btop Decors. All rights reserved.</p>
    </footer>
  );
}
