"use client";

import { useEffect, useRef, useState } from "react";
import ConsultationForm from "@/components/consultation-form/ConsultationForm";
import { CloseIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { CONTACT } from "@/lib/contact";
import { onOpenConsultation } from "@/lib/open-consultation";

const EXPAND_MS = 480;
const CONTRACT_MS = 320;
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

/** The button and the card share the same corner. On the homepage it lines up with the hero text. */
const cornerClass = "fixed right-4 bottom-4 z-40 sm:right-8 sm:bottom-14 [@media(max-height:500px)]:bottom-4 lg:right-[max(2.5rem,calc(50vw-57.5rem))]";

/** Button fixed to the screen that expands into the enquiry form and contracts back on click. */
export default function FloatingConsultation() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDialogElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const contractingRef = useRef(false);
  const [sent, setSent] = useState(false);
  const [formKey, setFormKey] = useState(0);

  /** Plays the card between the button's shape and its own; `contract` runs it backwards. */
  const play = (contract: boolean) => {
    const card = cardRef.current!;
    const timing: KeyframeAnimationOptions = {
      duration: contract ? CONTRACT_MS : EXPAND_MS,
      easing: EASING,
      fill: "both",
      direction: contract ? "reverse" : "normal",
    };
    const to = card.getBoundingClientRect();
    const from = buttonRef.current!.getBoundingClientRect();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // The form only shows once the card is near full size, so it never looks stretched.
    contentRef.current?.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], timing);
    return card.animate(
      reduced
        ? [{ opacity: 0 }, { opacity: 1 }]
        : [
            {
              transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`,
              borderRadius: `${to.width / 2}px / ${to.height / 2}px`,
              backgroundColor: "#d4c1a9",
            },
            { transform: "none", borderRadius: "16px", backgroundColor: "#faf7f2" },
          ],
      timing,
    );
  };

  /** Clears finished animations so the next measurement sees the card at full size. */
  const clearAnimations = () =>
    cardRef.current?.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());

  const expand = () => {
    const card = cardRef.current;
    if (!card || card.open) return;
    // Keep focus on the card, not the first field: that would open the keyboard on phones and
    // show a "please enter" error before anything was typed.
    contentRef.current!.inert = true;
    card.show();
    contentRef.current!.inert = false;
    card.focus({ preventScroll: true });
    play(false);
    buttonRef.current!.style.visibility = "hidden"; // the card takes the button's place
  };

  const contract = async (returnFocus = true) => {
    const card = cardRef.current;
    if (!card?.open || contractingRef.current) return;
    contractingRef.current = true;
    clearAnimations();
    await play(true).finished.catch(() => undefined);
    card.close();
    clearAnimations();
    contractingRef.current = false;
    buttonRef.current!.style.visibility = "";
    if (returnFocus) buttonRef.current!.focus({ preventScroll: true });
    if (sent) {
      setSent(false);
      setFormKey((key) => key + 1); // start fresh after a sent enquiry; otherwise keep what was typed
    }
  };

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!cardRef.current?.contains(event.target as Node)) void contract(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") void contract();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    const stopListening = onOpenConsultation(expand);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      stopListening();
    };
  });

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="dialog"
        onClick={expand}
        className={`${cornerClass} inline-flex h-12 cursor-pointer items-center rounded-full bg-primary px-7 sm:h-13 sm:px-9 text-[15px] font-medium text-ink shadow-[0_12px_32px_-8px_rgba(20,14,10,0.45)] transition-colors hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep`}
      >
        Let&apos;s talk
      </button>

      <dialog
        ref={cardRef}
        tabIndex={-1}
        aria-label="Book a free consultation"
        className={`${cornerClass} top-auto left-auto m-0 max-h-[calc(100dvh-2rem)] w-[min(420px,calc(100vw-2rem))] origin-top-left overflow-y-auto overscroll-contain rounded-2xl bg-cream shadow-[0_24px_70px_-16px_rgba(20,14,10,0.55)] outline-none sm:max-h-[calc(100dvh-5rem)] [@media(max-height:500px)]:max-h-[calc(100dvh-2rem)]`}
      >
        <div ref={contentRef}>
          <ConsultationForm key={formKey} onSent={() => setSent(true)} />
          {/* For visitors who would rather talk straight away */}
          <div className="px-5 pt-1 pb-6 sm:px-7">
            <p className="text-center text-[14px] text-muted">Or reach us directly</p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <a
                href={CONTACT.phone.href}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink text-[15px] font-medium text-white transition hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep"
              >
                <PhoneIcon className="size-4.5" />
                Call us
              </a>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1f8f4e] text-[15px] font-medium text-white transition hover:bg-[#19773f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-deep"
              >
                <WhatsAppIcon className="size-5" />
                WhatsApp
              </a>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close the form"
            onClick={() => void contract()}
            className="absolute top-5 right-5 flex size-9 cursor-pointer items-center justify-center rounded-full bg-primary text-ink transition hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <CloseIcon className="size-4.5" />
          </button>
        </div>
      </dialog>
    </>
  );
}
