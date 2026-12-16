import { Mail, Phone } from "lucide-react";
import { SocialLinks } from "@/components/SocialLinks";
import { CONTACT } from "@/lib/event";
import { GdgMark } from "./GdgMark";
import { RocketLaunch } from "./RocketLaunch";

const [user, domain] = CONTACT.email.split("@");

const CONTACTS = [
  {
    label: "Email",
    // on narrow screens wrap only before the @, never mid-word
    value: (
      <>
        {user}
        <wbr />@{domain}
      </>
    ),
    href: `mailto:${CONTACT.email}`,
    Icon: Mail,
    color: "#4285f4",
  },
  { label: "Phone", value: CONTACT.phoneLabel, href: `tel:${CONTACT.phone}`, Icon: Phone, color: "#34a853" },
];

/** Contact details: stacked and centred on smaller screens, one centred line on large ones. */
function ContactUs() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="flex flex-col items-center gap-4 lg:flex-row lg:gap-10"
    >
      <h2
        id="contact-heading"
        className="-rotate-2 border-3 border-black bg-[#fbbc05] px-3 py-1 text-lg font-bold uppercase text-black"
      >
        Contact us
      </h2>
      {/* stacked: rows share a left edge so the icons line up; the column itself stays centred */}
      <ul className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8 lg:gap-10">
        {CONTACTS.map(({ label, value, href, Icon, color }) => (
          <li key={label}>
            <a href={href} className="group flex items-center gap-3">
              <span
                aria-hidden
                className="flex size-10 shrink-0 items-center justify-center border-2 border-black text-black transition group-hover:-translate-y-0.5"
                style={{ background: color }}
              >
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 text-left">
                <span className="block text-xs font-bold uppercase tracking-widest text-[#f6f3ea]/60">
                  {label}
                </span>
                <span className="block font-bold group-hover:text-[#fbbc05] group-hover:underline">
                  {value}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t-3 border-[#f6f3ea] bg-[#0c0d12] px-5 py-10 sm:mt-16 sm:py-12">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-5">
        <ContactUs />
        <p className="mt-4 flex items-center gap-3 text-xl font-bold">
          <GdgMark className="h-8 w-auto" />
          GDG DAU
        </p>
        <RocketLaunch />
        <SocialLinks />
      </div>
    </footer>
  );
}
