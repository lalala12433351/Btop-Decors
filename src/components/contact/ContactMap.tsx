import { CONTACT } from "@/lib/contact";

/** Full-width Google map pinned to the Btop Decors listing; its own card shows the address and directions. */
export default function ContactMap() {
  return (
    <iframe
      src={CONTACT.mapEmbedUrl}
      title="Map showing Btop Decors in HSR Layout, Bengaluru"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className="block h-[420px] w-full border-0 bg-chip lg:h-[576px]"
    />
  );
}
