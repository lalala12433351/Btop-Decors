import { TRADE_FORM } from "@/lib/trade-partners";

/** Shown once a designer has sent the form, if there is a catalogue to give them. */
export default function CatalogueDownload() {
  const { file } = TRADE_FORM.catalogue;
  if (!file) return null;

  return (
    <a
      href={file}
      download
      className="mt-8 inline-flex h-14 items-center rounded-full bg-ink px-8 text-[16px] font-medium text-white transition hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep"
    >
      Download the catalogue (PDF)
    </a>
  );
}
