import { TRADE_FORM } from "@/lib/trade-partners";

/** Shown once a designer has sent the form. */
export default function CatalogueDownload() {
  const { file } = TRADE_FORM.catalogue;

  if (file) {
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

  if (process.env.NODE_ENV === "production") return null;
  return (
    <p className="mt-8 rounded-full border border-dashed border-primary px-6 py-3 text-[14px] text-muted">
      Sample: the catalogue download will appear here
    </p>
  );
}
