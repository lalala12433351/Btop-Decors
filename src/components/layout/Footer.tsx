import Image from "next/image";
import Link from "next/link";
import { CONTACT } from "@/lib/contact";
import { images } from "@/lib/images";
import { NAV_LINKS } from "@/lib/navigation";

const headingClass = "type-heading text-[20px] text-ink";
const linkClass =
  "inline-block py-2.5 sm:py-1.5 underline-offset-4 transition hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-deep";

export default function Footer() {
  const { logo } = images.brand;

  return (
    <footer className="border-t border-primary/40 bg-cream text-[15px] leading-relaxed text-muted sm:text-[16px]">
      <div className="site-container grid grid-cols-[auto_auto] justify-between gap-x-6 gap-y-12 py-16 sm:grid-cols-2 sm:justify-normal sm:gap-12 sm:py-20 lg:grid-cols-[repeat(4,auto)] lg:justify-between lg:gap-10 xl:py-24">
        <Image
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          unoptimized
          className="col-span-2 h-[100px] w-auto sm:col-span-1"
        />

        <div className="col-span-2 sm:col-span-1">
          <h2 className={headingClass}>Address</h2>
          <address className="mt-6 not-italic">
            {CONTACT.address.map((line) => (
              <span key={line} className="lg:block">
                {line}{" "}
              </span>
            ))}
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

      <p className="border-t border-primary/30 px-5 py-8 text-center text-[14px]">© Btop Decors. All rights reserved.</p>
    </footer>
  );
}
