import ConsultationForm from "@/components/consultation-form/ConsultationForm";
import { TRADE_FORM } from "@/lib/trade-partners";
import CatalogueDownload from "./CatalogueDownload";
import SectionHeading from "./SectionHeading";
import TalkFirst from "./TalkFirst";

export default function TradePartnerSection() {
  const { heading, intro, catalogue } = TRADE_FORM;
  // Only offer the catalogue to real visitors once there is a file to give them.
  const showCatalogue = Boolean(catalogue.file) || process.env.NODE_ENV !== "production";

  return (
    <section id="partner-form" aria-labelledby="partner-heading" className="section-space">
      <div className="site-container grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-20">
        <div>
          <SectionHeading id="partner-heading" heading={heading} intro={intro} />
          {showCatalogue && (
            <div className="mt-12 max-w-xl border-t border-primary pt-8">
              <h3 className="type-heading text-[24px] leading-snug text-ink">{catalogue.title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted sm:text-[17px]">{catalogue.text}</p>
            </div>
          )}
          <TalkFirst />
        </div>
        <ConsultationForm audience="designer" successExtra={<CatalogueDownload />} />
      </div>
    </section>
  );
}
